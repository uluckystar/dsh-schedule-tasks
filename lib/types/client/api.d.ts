/**
 * 定时任务浏览器端 API 客户端：同源 fetch 封装（context-doctor 范式）。
 * 每个端点返回业务信封 { ok:true, value } 或 { ok:false, error:{code,message} }；
 * 传输层失败（网络/非 JSON/HTTP 错误）合成同形失败信封。
 */
import type { ScheduleTask, ScheduleTaskInput, ScheduleTaskPatch, TaskId, TaskLogEntry } from '../types.ts';
/** 宿主 API 前缀（与宿主 routes.ts 一致）。 */
export declare const API_PREFIX = "/api/schedule-tasks";
/** 业务失败信封（code 放宽为字符串，涵盖传输层失败）。 */
export type ApiEnvelope<T> = {
    readonly ok: true;
    readonly value: T;
} | {
    readonly ok: false;
    readonly error: {
        readonly code: string;
        readonly message: string;
    };
};
/** 任务列表。 */
export declare function listTasks(): Promise<ApiEnvelope<readonly ScheduleTask[]>>;
/** 新建任务。 */
export declare function createTask(input: ScheduleTaskInput): Promise<ApiEnvelope<ScheduleTask>>;
/** 编辑任务。 */
export declare function updateTask(id: TaskId, patch: ScheduleTaskPatch): Promise<ApiEnvelope<ScheduleTask>>;
/** 启停任务。 */
export declare function toggleTask(id: TaskId, enabled: boolean): Promise<ApiEnvelope<ScheduleTask>>;
/** 删除任务。 */
export declare function deleteTask(id: TaskId): Promise<ApiEnvelope<{
    deleted: TaskId;
}>>;
/** 手动触发任务。 */
export declare function runTaskNow(id: TaskId): Promise<ApiEnvelope<TaskLogEntry>>;
