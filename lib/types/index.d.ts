/**
 * 定时任务插件 host 入口：默认导出 ScheduleTasksGateway 服务类。
 * Loader 以 Service 插件形态挂载（static inject + static Config + (ctx, config)）。
 */
export { ScheduleTasksGateway as default, type ScheduleTasksConfig } from './gateway.ts';
export type * from './types.ts';
