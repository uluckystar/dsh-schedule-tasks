/**
 * 定时任务插件浏览器入口：
 * - 挂载手写的 scheduleTasks Remote 贡献（ctx.remote.$mount）
 * - 注册 sidebar.footer.action 槽（id: schedule-tasks）→ 浮层面板
 * 数据通道：面板打开时轮询宿主 list()（第一版不做宿主事件推送）。
 */

import type { ClientContext } from '@deepseek-ai/dsh-client-runtime/client'
import type {} from '@deepseek-ai/dsh-client-locale/client'
import type {} from '@deepseek-ai/dsh-client-ui-sidebar/client'
import type {} from '@deepseek-ai/dsh-api-remotes/client'
import type { RemoteResult } from '@deepseek-ai/dsh-typert-protocol'
import type {
  ScheduleTaskDeleteResult, ScheduleTaskResult, ScheduleTaskRunResult, ScheduleTasksListResult,
} from '../types.ts'
import { ScheduleTasksPanel } from './ScheduleTasksPanel.tsx'
import { scheduleTasksRemote } from './remote.ts'
import { createTasksStore, type ScheduleTasksPort } from './store.ts'
import type { ScheduleTasksFace } from './face.ts'
import { en, NS, zh } from './locales.ts'

/** 必需服务：槽系统、locale 字典、Remote 客户端（scheduleTasks 命名空间由本插件
 * 在 async apply 中自行 $mount，因此不声明 remote.scheduleTasks 注入——声明会导致
 * Cordis 在激活前等待本插件自己才注册的服务，形成死锁）。 */
export const inject = ['slots', 'locale', 'remote']

/** 把 RemoteResult 信封解包为业务结果；载体失败合成一条带 message 的失败。 */
function unwrap<R extends { readonly ok: boolean; readonly error?: { readonly message?: string } }>(
  answered: RemoteResult<R>,
): R {
  if (answered.ok) return answered.value
  // 载体层失败（离线/中止/网关错误）不是业务分支；合成与业务失败同形的结果，
  // 面板统一读 error.message 展示。
  return { ok: false, error: { message: `RPC ${answered.error.code}: ${answered.error.message}` } } as R
}

/**
 * 插件主体。
 * @param ctx - 浏览器根上下文。
 * 异步 apply：先挂载 scheduleTasks Remote 命名空间（官方 api/remotes 范式），
 * 确保 ctx.remote.scheduleTasks.* 可用后才注册面板与首次读取。
 */
export async function apply(ctx: ClientContext): Promise<void> {
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'schedule-tasks: dictionaries')

  // Remote 贡献挂载（async：等待命名空间服务就绪；卸载即回滚）。
  const mountDispose = await ctx.remote.$mount(scheduleTasksRemote)
  ctx.effect(() => mountDispose, 'schedule-tasks: remote mount')

  const port: ScheduleTasksPort = {
    list: async () => ctx.remote.scheduleTasks.list(),
  }
  const tasks = createTasksStore(port, (error) => {
    console.error('[schedule-tasks] 读取任务失败:', error)
  })

  ctx.slots.inject('sidebar.footer.action', () => ctx.slots.register({
    name: 'sidebar.footer.action',
    id: 'schedule-tasks',
    order: 110,
    locale: NS,
    inject: (): ScheduleTasksFace => ({
      hooks: { tasks },
      onCreate: async (input): Promise<ScheduleTaskResult> => {
        const result = unwrap(await ctx.remote.scheduleTasks.create(input))
        tasks.refresh()
        return result
      },
      onUpdate: async (id, patch): Promise<ScheduleTaskResult> => {
        const result = unwrap(await ctx.remote.scheduleTasks.update({ id, patch }))
        tasks.refresh()
        return result
      },
      onToggle: async (id, enabled): Promise<ScheduleTaskResult> => {
        const result = unwrap(await ctx.remote.scheduleTasks.toggle({ id, enabled }))
        tasks.refresh()
        return result
      },
      onDelete: async (id): Promise<ScheduleTaskDeleteResult> => {
        const result = unwrap(await ctx.remote.scheduleTasks.delete({ id }))
        tasks.refresh()
        return result
      },
      onRunNow: async (id): Promise<ScheduleTaskRunResult> => {
        const result = unwrap(await ctx.remote.scheduleTasks.runNow({ id }))
        tasks.refresh()
        return result
      },
      onRefresh: () => { tasks.refresh() },
    }),
  }, ScheduleTasksPanel))

  tasks.refresh()
  ctx.on('connection/reset', () => {
    tasks.reset()
    tasks.refresh()
  })
}
