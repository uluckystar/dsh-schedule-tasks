/**
 * 定时任务插件浏览器入口（context-doctor 范式）：
 * - 注册 sidebar.footer.action 槽（id: schedule-tasks）→ 浮层面板
 * 数据通道：同源 fetch 调宿主 /api/schedule-tasks/*（见 api.ts），面板打开时轮询。
 */
import type { ClientContext } from '@deepseek-ai/dsh-client-runtime/client';
/** 必需服务：槽系统与 locale 字典。 */
export declare const inject: string[];
/**
 * 插件主体。
 * @param ctx - 浏览器根上下文。
 */
export declare function apply(ctx: ClientContext): void;
