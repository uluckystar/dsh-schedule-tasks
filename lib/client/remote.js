/**
 * 手写的 scheduleTasks Remote 客户端贡献（等价于 typert-generator 的
 * typert.remote-client.js，但 codec 用 src 级别的手写 zod schema）。
 *
 * 宿主侧 ScheduleTasksGateway 没有生成物时，网关对 `scheduleTasks/*` 走
 * src-claims 回退（src-json codec，参数名从方法源码解析），因此这里的
 * descriptor 必须与宿主方法签名一致：单对象参数 `request`、命名空间
 * `scheduleTasks`、方法名 list/create/update/toggle/delete/runNow。
 *
 * 客户端 `$mount` 强制 strict codec，故每个参数与结果都配 zod schema；
 * zod 是普通纯库，被内联进 client bundle。
 */
import { z } from 'zod';
const nonNegativeSafeInteger = z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER);
const taskIdSchema = z.string().min(1).transform((id) => id);
const taskLogEntrySchema = z.object({
    id: taskIdSchema,
    at: nonNegativeSafeInteger,
    ok: z.boolean(),
    detail: z.string(),
    durationMs: nonNegativeSafeInteger,
});
const scheduleTaskActionSchema = z.discriminatedUnion('kind', [
    z.object({ kind: z.literal('shell'), command: z.string().min(1) }),
    z.object({ kind: z.literal('notify'), message: z.string().min(1) }),
]);
const scheduleTaskSchema = z.object({
    id: taskIdSchema,
    name: z.string().min(1),
    cron: z.string().min(1),
    action: scheduleTaskActionSchema,
    enabled: z.boolean(),
    createdAt: nonNegativeSafeInteger,
    updatedAt: nonNegativeSafeInteger,
    nextRunAt: nonNegativeSafeInteger.nullable(),
    lastRunAt: nonNegativeSafeInteger.optional(),
    lastResult: taskLogEntrySchema.optional(),
    logs: z.array(taskLogEntrySchema),
});
const failureSchema = z.object({
    code: z.enum(['not-found', 'invalid-cron', 'invalid-action', 'busy']),
    message: z.string(),
});
function businessResultSchema(valueSchema) {
    return z.union([
        z.object({ ok: z.literal(true), value: valueSchema }),
        z.object({ ok: z.literal(false), error: failureSchema }),
    ]);
}
const listResultSchema = businessResultSchema(z.array(scheduleTaskSchema));
const taskResultSchema = businessResultSchema(scheduleTaskSchema);
const deleteResultSchema = businessResultSchema(z.object({ deleted: taskIdSchema }));
const runResultSchema = businessResultSchema(taskLogEntrySchema);
const inputSchema = z.object({
    name: z.string().min(1),
    cron: z.string().min(1),
    action: scheduleTaskActionSchema,
});
const patchSchema = z.object({
    name: z.string().min(1).optional(),
    cron: z.string().min(1).optional(),
    action: scheduleTaskActionSchema.optional(),
    enabled: z.boolean().optional(),
});
const idRequestSchema = z.object({ id: taskIdSchema });
const updateRequestSchema = z.object({ id: taskIdSchema, patch: patchSchema });
const toggleRequestSchema = z.object({ id: taskIdSchema, enabled: z.boolean() });
/** strict codec 便捷构造。 */
function strict(typeSymbol, schema) {
    return { mode: 'strict', typeSymbol, schema };
}
const DIRECT = { kind: 'direct' };
/** 浏览器端挂载用的贡献描述符（与宿主 src-claims 端点一一对应）。 */
export const scheduleTasksRemote = {
    package: 'dsh-schedule-tasks',
    descriptors: [
        {
            id: 'dsh-schedule-tasks#scheduleTasks/list',
            service: 'scheduleTasks', namespace: 'scheduleTasks', method: 'list',
            invocation: DIRECT, parameters: [],
            result: strict('dsh-schedule-tasks/types#ScheduleTasksListResult', listResultSchema),
        },
        {
            id: 'dsh-schedule-tasks#scheduleTasks/create',
            service: 'scheduleTasks', namespace: 'scheduleTasks', method: 'create',
            invocation: DIRECT,
            parameters: [{ name: 'request', wire: 'request', source: 'json', codec: strict('dsh-schedule-tasks/types#ScheduleTaskInput', inputSchema) }],
            result: strict('dsh-schedule-tasks/types#ScheduleTaskResult', taskResultSchema),
        },
        {
            id: 'dsh-schedule-tasks#scheduleTasks/update',
            service: 'scheduleTasks', namespace: 'scheduleTasks', method: 'update',
            invocation: DIRECT,
            parameters: [{ name: 'request', wire: 'request', source: 'json', codec: strict('dsh-schedule-tasks/types#ScheduleTaskUpdateRequest', updateRequestSchema) }],
            result: strict('dsh-schedule-tasks/types#ScheduleTaskResult', taskResultSchema),
        },
        {
            id: 'dsh-schedule-tasks#scheduleTasks/toggle',
            service: 'scheduleTasks', namespace: 'scheduleTasks', method: 'toggle',
            invocation: DIRECT,
            parameters: [{ name: 'request', wire: 'request', source: 'json', codec: strict('dsh-schedule-tasks/types#ScheduleTaskToggleRequest', toggleRequestSchema) }],
            result: strict('dsh-schedule-tasks/types#ScheduleTaskResult', taskResultSchema),
        },
        {
            id: 'dsh-schedule-tasks#scheduleTasks/delete',
            service: 'scheduleTasks', namespace: 'scheduleTasks', method: 'delete',
            invocation: DIRECT,
            parameters: [{ name: 'request', wire: 'request', source: 'json', codec: strict('dsh-schedule-tasks/types#ScheduleTaskIdRequest', idRequestSchema) }],
            result: strict('dsh-schedule-tasks/types#ScheduleTaskDeleteResult', deleteResultSchema),
        },
        {
            id: 'dsh-schedule-tasks#scheduleTasks/runNow',
            service: 'scheduleTasks', namespace: 'scheduleTasks', method: 'runNow',
            invocation: DIRECT,
            parameters: [{ name: 'request', wire: 'request', source: 'json', codec: strict('dsh-schedule-tasks/types#ScheduleTaskIdRequest', idRequestSchema) }],
            result: strict('dsh-schedule-tasks/types#ScheduleTaskRunResult', runResultSchema),
        },
    ],
};
