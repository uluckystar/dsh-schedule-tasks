/**
 * 定时任务插件 host 入口（context-doctor 范式）：
 * - 挂载 ScheduleTasksGateway 服务（调度循环 + 任务 CRUD + shell/notify 执行）
 * - 有 web 服务时注册 /api/schedule-tasks/* 路由（浏览器面板数据通道），
 *   headless/CLI 环境无 webServer 时自动跳过，调度服务本身不受影响。
 */
import type { Context } from '@deepseek-ai/cordis';
import { type ScheduleTasksConfig } from './gateway.ts';
export { ScheduleTasksGateway, type ScheduleTasksConfig } from './gateway.ts';
export { makeScheduleRoutes, API_PREFIX } from './routes.ts';
export { nextRunAt, parseCron } from './cron.ts';
export type { ScheduleTask, ScheduleTaskAction, ScheduleTaskInput, ScheduleTaskPatch, ScheduleTasksFailure, TaskId, TaskLogEntry, } from './types.ts';
/** 插件名（cordis patch 里 id 与之一致）。 */
export declare const name = "schedule-tasks";
/** 依赖服务。 */
export declare const inject: readonly ["timer"];
/** 插件入口。 */
export declare function apply(ctx: Context, config?: Partial<ScheduleTasksConfig>): void;
