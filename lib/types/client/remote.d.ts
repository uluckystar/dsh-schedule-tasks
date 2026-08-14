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
import type { RemoteResult, TypertRemoteContribution } from '@deepseek-ai/dsh-typert-protocol';
import type { ScheduleTaskDeleteResult, ScheduleTaskInput, ScheduleTaskPatch, ScheduleTaskResult, ScheduleTaskRunResult, ScheduleTasksListResult, TaskId } from '../types.ts';
/** 类型化命名空间：`ctx.remote.scheduleTasks.*` 的签名来源。 */
export interface ScheduleTasksRemoteNamespace {
    list(): Promise<RemoteResult<ScheduleTasksListResult>>;
    create(request: ScheduleTaskInput): Promise<RemoteResult<ScheduleTaskResult>>;
    update(request: {
        readonly id: TaskId;
        readonly patch: ScheduleTaskPatch;
    }): Promise<RemoteResult<ScheduleTaskResult>>;
    toggle(request: {
        readonly id: TaskId;
        readonly enabled: boolean;
    }): Promise<RemoteResult<ScheduleTaskResult>>;
    delete(request: {
        readonly id: TaskId;
    }): Promise<RemoteResult<ScheduleTaskDeleteResult>>;
    runNow(request: {
        readonly id: TaskId;
    }): Promise<RemoteResult<ScheduleTaskRunResult>>;
}
declare module '@deepseek-ai/dsh-typert-protocol' {
    interface TypertRemoteMap {
        'scheduleTasks/list': ScheduleTasksRemoteNamespace['list'];
        'scheduleTasks/create': ScheduleTasksRemoteNamespace['create'];
        'scheduleTasks/update': ScheduleTasksRemoteNamespace['update'];
        'scheduleTasks/toggle': ScheduleTasksRemoteNamespace['toggle'];
        'scheduleTasks/delete': ScheduleTasksRemoteNamespace['delete'];
        'scheduleTasks/runNow': ScheduleTasksRemoteNamespace['runNow'];
    }
    interface TypertRemoteNamespaceMap {
        'scheduleTasks': ScheduleTasksRemoteNamespace;
    }
}
/** 浏览器端挂载用的贡献描述符（与宿主 src-claims 端点一一对应）。 */
export declare const scheduleTasksRemote: TypertRemoteContribution;
