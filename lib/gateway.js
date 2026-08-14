/**
 * 定时任务宿主席位：ScheduleTasksGateway。
 * - TypertRemoteService：`scheduleTasks` Remote 命名空间（浏览器面板经
 *   ctx.remote.scheduleTasks.* 读写）。无 typert-generator 生成物时网关走
 *   src-claims 回退（src-json codec），因此方法签名参数必须保持简单标识符
 *   （单一 `request` 对象参数）。
 * - cron 调度循环：ctx.timer.interval 每 tickIntervalMs 检查一次，命中即执行；
 *   每任务一把运行锁，杜绝重叠执行。
 * - 触发动作第一版：shell 命令（child_process exec，超时/输出截断）与
 *   站内通知（记录通知型日志）。
 * - 持久化：storage-domain 域 `schedule_tasks`（storage-json → $DSH_HOME/storages/）。
 * - 启动策略：重启后从当前时刻重算 nextRunAt，不补跑错过的触发（避免重启风暴）；
 *   手动触发 runNow 可随时补跑。
 */
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
import { exec as execCallback } from 'node:child_process';
import { promisify } from 'node:util';
import { randomUUID } from 'node:crypto';
import { mkdtempSync, readFileSync, renameSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Service } from '@deepseek-ai/cordis';
import s from '@deepseek-ai/schemastery';
import { Remote, TypertRemoteService } from '@deepseek-ai/dsh-typert-protocol';
import { nextRunAt, parseCron } from "./cron.js";
import { taskListSchema } from "./spec.js";
const execAsync = promisify(execCallback);
/** shell 结果 detail 的单侧截断长度。 */
const RESULT_DETAIL_LIMIT = 2000;
/** 业务结果构造器。 */
function ok(value) {
    return { ok: true, value };
}
function rejected(error) {
    return { ok: false, error };
}
function failure(code, message) {
    return { code, message };
}
/**
 * 定时任务 Remote 服务。
 * @typert service scheduleTasks
 */
let ScheduleTasksGateway = (() => {
    let _classSuper = TypertRemoteService;
    let _instanceExtraInitializers = [];
    let _list_decorators;
    let _create_decorators;
    let _update_decorators;
    let _toggle_decorators;
    let _delete_decorators;
    let _runNow_decorators;
    return class ScheduleTasksGateway extends _classSuper {
        static {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
            _list_decorators = [Remote('list')];
            _create_decorators = [Remote('create')];
            _update_decorators = [Remote('update')];
            _toggle_decorators = [Remote('toggle')];
            _delete_decorators = [Remote('delete')];
            _runNow_decorators = [Remote('runNow')];
            __esDecorate(this, null, _list_decorators, { kind: "method", name: "list", static: false, private: false, access: { has: obj => "list" in obj, get: obj => obj.list }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _create_decorators, { kind: "method", name: "create", static: false, private: false, access: { has: obj => "create" in obj, get: obj => obj.create }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _update_decorators, { kind: "method", name: "update", static: false, private: false, access: { has: obj => "update" in obj, get: obj => obj.update }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _toggle_decorators, { kind: "method", name: "toggle", static: false, private: false, access: { has: obj => "toggle" in obj, get: obj => obj.toggle }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _delete_decorators, { kind: "method", name: "delete", static: false, private: false, access: { has: obj => "delete" in obj, get: obj => obj.delete }, metadata: _metadata }, null, _instanceExtraInitializers);
            __esDecorate(this, null, _runNow_decorators, { kind: "method", name: "runNow", static: false, private: false, access: { has: obj => "runNow" in obj, get: obj => obj.runNow }, metadata: _metadata }, null, _instanceExtraInitializers);
            if (_metadata) Object.defineProperty(this, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        }
        static inject = ['timer'];
        /** Loader 校验的部署配置。 */
        static Config = s.object({
            maxLogsPerTask: s.number().step(1).min(1).default(20),
            shellTimeoutMs: s.number().step(1).min(1000).default(60_000),
            allowShell: s.boolean().default(true),
            tickIntervalMs: s.number().step(1).min(1000).default(30_000),
            workDir: s.string().default(''),
        });
        config = __runInitializers(this, _instanceExtraInitializers);
        /** 持久化文件：$DSH_HOME/storages/schedule_tasks.json（自管原子写，不依赖 storage-domain 服务链）。 */
        storePath;
        /** 内存任务表：持久化介质之上的读源，写路径串行。 */
        tasks = new Map();
        /** 全局读写串行链（文件写是异步的，避免交错）。 */
        mutations = Promise.resolve();
        /** 正在执行的任务集合（运行锁，防重叠触发）。 */
        running = new Set();
        /**
         * @param ctx - 宿主 Context（storageDomain + timer 服务）。
         * @param config - 部署配置。
         */
        constructor(ctx, config) {
            super(ctx, 'scheduleTasks');
            this.config = config;
            const base = ctx.baseUrl !== undefined ? new URL(ctx.baseUrl).pathname : '';
            const home = process.env.DSH_HOME ?? (base === '' ? '' : join(base, '..', '..', '..'));
            // DSH_HOME 优先；回退到 ctx.baseUrl 所在目录的上上级（profile 结构 ~/.dsh/profiles/<name>）
            this.storePath = home === '' ? '' : join(home, 'storages', 'schedule_tasks.json');
        }
        /** 装载持久化任务并启动调度循环。 */
        async [Service.init]() {
            // 装载：重启后从当前时刻重算 nextRunAt（不补跑错过的触发）。
            for (const task of this.loadStore()) {
                this.tasks.set(task.id, task);
            }
            await this.flushStore();
            const tickMs = Math.max(1000, this.config.tickIntervalMs);
            this.ctx.timer.interval(() => { void this.tick(); }, tickMs);
        }
        /** 读取持久化文件（容错：缺失/损坏返回空表）。 */
        loadStore() {
            try {
                if (!existsSync(this.storePath))
                    return [];
                const raw = JSON.parse(readFileSync(this.storePath, 'utf8'));
                const parsed = taskListSchema.safeParse(raw);
                if (!parsed.success)
                    return [];
                return [...parsed.data];
            }
            catch {
                return [];
            }
        }
        /** 原子写持久化文件：先写临时文件再 rename。 */
        writeStore() {
            if (this.storePath === '')
                return;
            try {
                mkdirSync(join(this.storePath, '..'), { recursive: true });
                const tmp = join(mkdtempSync(join(tmpdir(), 'dsh-st-')), 'store.json');
                writeFileSync(tmp, JSON.stringify([...this.tasks.values()], null, 2), 'utf8');
                renameSync(tmp, this.storePath);
            }
            catch (error) {
                this.ctx.logger.warn(`[schedule-tasks] 持久化写入失败: ${String(error)}`);
            }
        }
        /** 把一次写操作串到全局链尾并落盘。 */
        enqueue(operation) {
            const result = this.mutations.then(operation, operation);
            this.mutations = result.then(() => undefined, () => undefined);
            return result;
        }
        /** 落盘（在写链尾部执行）。 */
        async flushStore() {
            await this.enqueue(async () => { this.writeStore(); });
        }
        /** 装载时对陈旧 cron 表达式的宽容：解析失败的任务保留原样并停用调度。 */
        withCronError(task) {
            const parsed = parseCron(task.cron);
            if (parsed.ok)
                return task;
            return { ...task, nextRunAt: null, updatedAt: Date.now() };
        }
        /** 依当前时间重算 nextRunAt（禁用或解析失败 → null），返回新任务对象。 */
        recomputeNextRun(task) {
            if (!task.enabled) {
                return task.nextRunAt === null ? task : { ...task, nextRunAt: null, updatedAt: Date.now() };
            }
            const parsed = parseCron(task.cron);
            if (!parsed.ok) {
                return task.nextRunAt === null ? task : { ...task, nextRunAt: null, updatedAt: Date.now() };
            }
            const next = nextRunAt(parsed.schedule, new Date());
            if (next === null) {
                return task.nextRunAt === null ? task : { ...task, nextRunAt: null, updatedAt: Date.now() };
            }
            const nextRunAtValue = next.getTime();
            return task.nextRunAt === nextRunAtValue ? task : { ...task, nextRunAt: nextRunAtValue, updatedAt: Date.now() };
        }
        /** 调度 tick：触发所有到点且未在运行的任务。 */
        async tick() {
            const now = Date.now();
            for (const task of [...this.tasks.values()]) {
                if (!task.enabled)
                    continue;
                if (task.nextRunAt === null || task.nextRunAt > now)
                    continue;
                if (this.running.has(task.id))
                    continue;
                void this.execute(task.id, task, now);
            }
        }
        /** 执行一个任务并落盘（运行锁保护；失败也记录并继续调度）。 */
        async execute(taskId, task, at) {
            this.running.add(taskId);
            try {
                const entry = await this.perform(task, at);
                await this.enqueue(async () => {
                    const current = this.tasks.get(taskId);
                    if (current === undefined)
                        return;
                    const logs = [...current.logs, entry].slice(-this.config.maxLogsPerTask);
                    const updated = {
                        ...current,
                        lastRunAt: entry.at,
                        lastResult: entry,
                        logs,
                        updatedAt: Date.now(),
                        nextRunAt: this.recomputeNextRun({ ...current, logs, lastRunAt: entry.at, lastResult: entry }).nextRunAt,
                    };
                    this.tasks.set(taskId, updated);
                    this.writeStore();
                });
            }
            finally {
                this.running.delete(taskId);
            }
        }
        /** 执行动作本身，产出一次执行记录。 */
        async perform(task, at) {
            if (task.action.kind === 'notify') {
                return { id: this.newEntryId(), at, ok: true, detail: task.action.message, durationMs: 0 };
            }
            if (!this.config.allowShell) {
                return {
                    id: this.newEntryId(), at, ok: false,
                    detail: 'shell 动作被配置禁用（allowShell=false）', durationMs: 0,
                };
            }
            const started = Date.now();
            try {
                const { stdout, stderr } = await execAsync(task.action.command, {
                    timeout: this.config.shellTimeoutMs,
                    maxBuffer: 1024 * 1024,
                    cwd: this.config.workDir === '' ? undefined : this.config.workDir,
                    shell: '/bin/sh',
                });
                const tail = [stdout, stderr].map(text => text.trim()).filter(text => text !== '').join('\n');
                return {
                    id: this.newEntryId(), at, ok: true,
                    detail: truncate(tail === '' ? '(无输出)' : tail, RESULT_DETAIL_LIMIT),
                    durationMs: Date.now() - started,
                };
            }
            catch (error) {
                const reason = error instanceof Error
                    ? error.killed === true
                        ? `命令超时（>${this.config.shellTimeoutMs}ms）`
                        : error.message
                    : String(error);
                return {
                    id: this.newEntryId(), at, ok: false,
                    detail: truncate(reason, RESULT_DETAIL_LIMIT), durationMs: Date.now() - started,
                };
            }
        }
        newEntryId() {
            return randomUUID();
        }
        /** 把一次写操作串到全局链尾。 */
        buildDraft(input) {
            const name = input.name.trim();
            if (name === '')
                return { ok: false, error: failure('invalid-action', '任务名称不能为空') };
            if (input.action.kind === 'shell' && !this.config.allowShell) {
                return { ok: false, error: failure('invalid-action', 'shell 动作被配置禁用（allowShell=false）') };
            }
            const parsed = parseCron(input.cron);
            if (!parsed.ok)
                return { ok: false, error: failure('invalid-cron', parsed.message) };
            const next = nextRunAt(parsed.schedule, new Date());
            return {
                ok: true,
                draft: {
                    name, cron: input.cron.trim(), action: input.action, enabled: true,
                    nextRunAt: next === null ? null : next.getTime(), logs: [],
                },
            };
        }
        /** 任务列表（按名称稳定排序），含下次触发与最近日志。 */
        async list() {
            const tasks = [...this.tasks.values()].sort((left, right) => left.name.localeCompare(right.name));
            return ok(tasks);
        }
        /** 新建任务：校验 cron 与动作后落盘。 */
        async create(request) {
            const draft = this.buildDraft(request);
            if (!draft.ok)
                return draft;
            const now = Date.now();
            const task = {
                ...draft.draft, id: this.newEntryId(), createdAt: now, updatedAt: now,
            };
            await this.enqueue(async () => {
                this.tasks.set(task.id, task);
                this.writeStore();
            });
            return ok(task);
        }
        /** 编辑任务：cron/动作变更时重新校验并重算 nextRunAt。 */
        async update(request) {
            return this.enqueue(async () => {
                const current = this.tasks.get(request.id);
                if (current === undefined)
                    return rejected(failure('not-found', `任务 ${request.id} 不存在`));
                let next = { ...current, ...request.patch, updatedAt: Date.now() };
                if (request.patch.cron !== undefined) {
                    const parsed = parseCron(request.patch.cron);
                    if (!parsed.ok)
                        return rejected(failure('invalid-cron', parsed.message));
                    next = { ...next, cron: request.patch.cron.trim() };
                }
                if (request.patch.action !== undefined && request.patch.action.kind === 'shell' && !this.config.allowShell) {
                    return rejected(failure('invalid-action', 'shell 动作被配置禁用（allowShell=false）'));
                }
                if (request.patch.name !== undefined && next.name.trim() === '') {
                    return rejected(failure('invalid-action', '任务名称不能为空'));
                }
                next = this.recomputeNextRun(next);
                this.tasks.set(next.id, next);
                this.writeStore();
                return ok(next);
            });
        }
        /** 启停：enabled 翻转后重算 nextRunAt（禁用 → null）。 */
        async toggle(request) {
            return this.enqueue(async () => {
                const current = this.tasks.get(request.id);
                if (current === undefined)
                    return rejected(failure('not-found', `任务 ${request.id} 不存在`));
                const next = this.recomputeNextRun({ ...current, enabled: request.enabled, updatedAt: Date.now() });
                this.tasks.set(next.id, next);
                this.writeStore();
                return ok(next);
            });
        }
        /** 删除任务。 */
        async delete(request) {
            return this.enqueue(async () => {
                if (!this.tasks.has(request.id))
                    return rejected(failure('not-found', `任务 ${request.id} 不存在`));
                this.tasks.delete(request.id);
                this.writeStore();
                return ok({ deleted: request.id });
            });
        }
        /** 手动立即触发（禁用任务也可触发）；返回本次执行记录并落盘。 */
        async runNow(request) {
            const task = this.tasks.get(request.id);
            if (task === undefined)
                return rejected(failure('not-found', `任务 ${request.id} 不存在`));
            if (this.running.has(request.id))
                return rejected(failure('busy', `任务 ${request.id} 正在执行`));
            const entry = await this.perform(task, Date.now());
            await this.enqueue(async () => {
                const current = this.tasks.get(request.id);
                if (current === undefined)
                    return;
                const logs = [...current.logs, entry].slice(-this.config.maxLogsPerTask);
                const updated = {
                    ...current,
                    lastRunAt: entry.at,
                    lastResult: entry,
                    logs,
                    updatedAt: Date.now(),
                    nextRunAt: this.recomputeNextRun({ ...current, logs, lastRunAt: entry.at, lastResult: entry }).nextRunAt,
                };
                this.tasks.set(request.id, updated);
                this.writeStore();
            });
            return ok(entry);
        }
    };
})();
export { ScheduleTasksGateway };
/** 截断长文本到上限（保留尾部，前加省略标记）。 */
function truncate(text, limit) {
    if (text.length <= limit)
        return text;
    return `…${text.slice(-limit)}`;
}
