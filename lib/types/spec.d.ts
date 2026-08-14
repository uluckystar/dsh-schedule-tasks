/**
 * 定时任务的持久化 schema（自管 JSON 文件：$DSH_HOME/storages/schedule_tasks.json）。
 * 全部字段经 zod 校验，加载时容错（缺失/损坏返回空表）。
 */
import { z } from 'zod';
import type { ScheduleTask, ScheduleTaskAction, TaskId, TaskLogEntry } from './types.ts';
/** 任务 id：非空字符串，带品牌。 */
export declare const taskIdSchema: z.ZodPipe<z.ZodString, z.ZodTransform<TaskId, string>>;
/** 触发动作：按 kind 判别。 */
export declare const taskActionSchema: z.ZodType<ScheduleTaskAction>;
/** 一次执行记录。 */
export declare const taskLogEntrySchema: z.ZodType<TaskLogEntry>;
/** 一条持久化任务。日志环形缓冲由宿主在写入时裁剪。 */
export declare const scheduleTaskSchema: z.ZodType<ScheduleTask>;
/** 任务列表校验（自管 JSON 文件格式）。 */
export declare const taskListSchema: z.ZodType<ScheduleTask[]>;
