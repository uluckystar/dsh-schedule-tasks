/** 定时任务面板 UI 字典。 */
export declare const NS = "scheduleTasks";
/** 简体中文文案。 */
export declare const zh: {
    'panel.trigger': string;
    'panel.triggerAria': string;
    'panel.title': string;
    'panel.enabledCount': string;
    'panel.empty': string;
    'panel.loading': string;
    'panel.readFailed': string;
    'panel.operationFailed': string;
    'action.newTask': string;
    'action.save': string;
    'action.cancel': string;
    'action.runNow': string;
    'action.toggleOn': string;
    'action.toggleOff': string;
    'action.edit': string;
    'action.delete': string;
    'action.confirmDelete': string;
    'status.enabled': string;
    'status.disabled': string;
    'status.noSchedule': string;
    'field.name': string;
    'field.namePlaceholder': string;
    'field.cron': string;
    'field.cronPlaceholder': string;
    'field.cronHint': string;
    'field.action': string;
    'actionKind.shell': string;
    'actionKind.shellPlaceholder': string;
    'actionKind.notify': string;
    'actionKind.notifyPlaceholder': string;
    'task.nextRun': string;
    'task.lastRun': string;
    'task.never': string;
    'task.logs': string;
    'task.noLogs': string;
    'task.result.ok': string;
    'task.result.fail': string;
    'task.duration': string;
    'time.justNow': string;
};
/** English copy (mirror keys). */
export declare const en: Record<keyof typeof zh, string>;
/** 本插件 locale 命名空间键。 */
export type ScheduleTasksKey = keyof typeof zh;
declare module '@deepseek-ai/dsh-client-ui-slots' {
    interface LocaleNamespaceMap {
        /** 定时任务面板文案。 */
        'scheduleTasks': ScheduleTasksKey;
    }
}
