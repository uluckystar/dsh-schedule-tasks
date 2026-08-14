/**
 * 定时任务插件浏览器入口：
 * - 挂载手写的 scheduleTasks Remote 贡献（ctx.remote.$mount）
 * - 注册 sidebar.footer.action 槽（id: schedule-tasks）→ 浮层面板
 * 数据通道：面板打开时轮询宿主 list()（第一版不做宿主事件推送）。
 */
import type { ClientContext } from '@deepseek-ai/dsh-client-runtime/client';
/** 必需服务：槽系统、locale 字典、Remote 客户端（scheduleTasks 命名空间由本插件
 * 在 async apply 中自行 $mount，因此不声明 remote.scheduleTasks 注入——声明会导致
 * Cordis 在激活前等待本插件自己才注册的服务，形成死锁）。 */
export declare const inject: string[];
/**
 * 插件主体。
 * @param ctx - 浏览器根上下文。
 * 异步 apply：先挂载 scheduleTasks Remote 命名空间（官方 api/remotes 范式），
 * 确保 ctx.remote.scheduleTasks.* 可用后才注册面板与首次读取。
 */
export declare function apply(ctx: ClientContext): Promise<void>;
