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
import { Context, Service } from '@deepseek-ai/cordis';
import s from '@deepseek-ai/schemastery';
import { TypertRemoteService } from '@deepseek-ai/dsh-typert-protocol';
import type { ScheduleTaskDeleteResult, ScheduleTaskInput, ScheduleTaskPatch, ScheduleTaskResult, ScheduleTaskRunResult, ScheduleTasksListResult, TaskId } from './types.ts';
/** 部署可调项（cordis.yml config 可改，见 cordis.patch.yml）。 */
export interface ScheduleTasksConfig {
    /** 每任务保留的最近执行日志条数。 */
    readonly maxLogsPerTask: number;
    /** shell 命令执行超时（毫秒）。 */
    readonly shellTimeoutMs: number;
    /** 是否允许 shell 触发动作；false 时 shell 型任务创建/触发被拒绝。 */
    readonly allowShell: boolean;
    /** 调度循环检查间隔（毫秒），最小 1000。 */
    readonly tickIntervalMs: number;
    /** shell 命令工作目录；空串继承宿主进程 cwd。 */
    readonly workDir: string;
}
/**
 * 定时任务 Remote 服务。
 * @typert service scheduleTasks
 */
export declare class ScheduleTasksGateway extends TypertRemoteService {
    static inject: string[];
    /** Loader 校验的部署配置。 */
    static Config: s<ScheduleTasksConfig>;
    private readonly config;
    /** 持久化文件：$DSH_HOME/storages/schedule_tasks.json（自管原子写，不依赖 storage-domain 服务链）。 */
    private readonly storePath;
    /** 内存任务表：持久化介质之上的读源，写路径串行。 */
    private readonly tasks;
    /** 全局读写串行链（文件写是异步的，避免交错）。 */
    private mutations;
    /** 正在执行的任务集合（运行锁，防重叠触发）。 */
    private readonly running;
    /**
     * @param ctx - 宿主 Context（storageDomain + timer 服务）。
     * @param config - 部署配置。
     */
    constructor(ctx: Context, config: ScheduleTasksConfig);
    /** 装载持久化任务并启动调度循环。 */
    protected [Service.init](): Promise<void>;
    /** 读取持久化文件（容错：缺失/损坏返回空表）。 */
    private loadStore;
    /** 原子写持久化文件：先写临时文件再 rename。 */
    private writeStore;
    /** 把一次写操作串到全局链尾并落盘。 */
    private enqueue;
    /** 落盘（在写链尾部执行）。 */
    private flushStore;
    /** 装载时对陈旧 cron 表达式的宽容：解析失败的任务保留原样并停用调度。 */
    private withCronError;
    /** 依当前时间重算 nextRunAt（禁用或解析失败 → null），返回新任务对象。 */
    private recomputeNextRun;
    /** 调度 tick：触发所有到点且未在运行的任务。 */
    private tick;
    /** 执行一个任务并落盘（运行锁保护；失败也记录并继续调度）。 */
    private execute;
    /** 执行动作本身，产出一次执行记录。 */
    private perform;
    private newEntryId;
    /** 把一次写操作串到全局链尾。 */
    private buildDraft;
    /** 任务列表（按名称稳定排序），含下次触发与最近日志。 */
    list(): Promise<ScheduleTasksListResult>;
    /** 新建任务：校验 cron 与动作后落盘。 */
    create(request: ScheduleTaskInput): Promise<ScheduleTaskResult>;
    /** 编辑任务：cron/动作变更时重新校验并重算 nextRunAt。 */
    update(request: {
        readonly id: TaskId;
        readonly patch: ScheduleTaskPatch;
    }): Promise<ScheduleTaskResult>;
    /** 启停：enabled 翻转后重算 nextRunAt（禁用 → null）。 */
    toggle(request: {
        readonly id: TaskId;
        readonly enabled: boolean;
    }): Promise<ScheduleTaskResult>;
    /** 删除任务。 */
    delete(request: {
        readonly id: TaskId;
    }): Promise<ScheduleTaskDeleteResult>;
    /** 手动立即触发（禁用任务也可触发）；返回本次执行记录并落盘。 */
    runNow(request: {
        readonly id: TaskId;
    }): Promise<ScheduleTaskRunResult>;
}
