import type { WebRoute } from '@deepseek-ai/dsh-host-webserver';
import type { ScheduleTask, ScheduleTaskDeleteResult, ScheduleTaskInput, ScheduleTaskPatch, ScheduleTaskResult, ScheduleTaskRunResult, ScheduleTasksListResult, TaskId } from './types.ts';
import type { ScheduleTasksGateway } from './gateway.ts';
/** 浏览器侧 API 前缀。 */
export declare const API_PREFIX = "/api/schedule-tasks";
/** 构造定时任务路由表。 */
export declare function makeScheduleRoutes(gateway: ScheduleTasksGateway): WebRoute[];
export type { ScheduleTask, ScheduleTaskDeleteResult, ScheduleTaskInput, ScheduleTaskPatch, ScheduleTaskResult, ScheduleTaskRunResult, ScheduleTasksListResult, TaskId, };
