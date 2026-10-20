/**
 * 定时任务插件浏览器入口（context-doctor 范式）：
 * - 注册 sidebar.footer.action 槽（id: schedule-tasks）→ 浮层面板
 * 数据通道：同源 fetch 调宿主 /api/schedule-tasks/*（见 api.ts），面板打开时轮询。
 */
import { ScheduleTasksPanel } from "./ScheduleTasksPanel.js";
import { createTask, deleteTask, listTasks, runTaskNow, toggleTask, updateTask, } from "./api.js";
import { createTasksStore } from "./store.js";
import { en, NS, zh } from "./locales.js";
/** 必需服务：槽系统与 locale 字典。 */
export const inject = ['slots', 'locale'];
/** 把业务信封解包；失败时保持原样（面板统一读 error.message）。 */
function unwrap(answered) {
    return answered;
}
/**
 * 插件主体。
 * @param ctx - 浏览器根上下文。
 */
export function apply(ctx) {
    ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'schedule-tasks: dictionaries');
    const port = {
        list: async () => listTasks(),
    };
    const tasks = createTasksStore(port, (error) => {
        console.error('[schedule-tasks] 读取任务失败:', error);
    });
    ctx.slots.inject('sidebar.footer.action', () => ctx.slots.register({
        name: 'sidebar.footer.action',
        id: 'schedule-tasks',
        order: 110,
        locale: NS,
        inject: () => ({
            hooks: { tasks },
            onCreate: async (input) => {
                const result = unwrap(await createTask(input));
                tasks.refresh();
                return result;
            },
            onUpdate: async (id, patch) => {
                const result = unwrap(await updateTask(id, patch));
                tasks.refresh();
                return result;
            },
            onToggle: async (id, enabled) => {
                const result = unwrap(await toggleTask(id, enabled));
                tasks.refresh();
                return result;
            },
            onDelete: async (id) => {
                const result = unwrap(await deleteTask(id));
                tasks.refresh();
                return result;
            },
            onRunNow: async (id) => {
                const result = unwrap(await runTaskNow(id));
                tasks.refresh();
                return result;
            },
            onRefresh: () => { tasks.refresh(); },
        }),
    }, ScheduleTasksPanel));
    tasks.refresh();
    ctx.on('connection/reset', () => {
        tasks.reset();
        tasks.refresh();
    });
}
