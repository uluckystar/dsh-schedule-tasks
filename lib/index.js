import { ScheduleTasksGateway } from "./gateway.js";
import { makeScheduleRoutes } from "./routes.js";
export { ScheduleTasksGateway } from "./gateway.js";
export { makeScheduleRoutes, API_PREFIX } from "./routes.js";
export { nextRunAt, parseCron } from "./cron.js";
/** 插件名（cordis patch 里 id 与之一致）。 */
export const name = 'schedule-tasks';
/** 依赖服务。 */
export const inject = ['timer'];
/** 插件入口。 */
export function apply(ctx, config = {}) {
    // 1. 调度服务
    // Service 构造即注册到插件上下文（供路由与外部读取），无需显式 provide
    const gateway = new ScheduleTasksGateway(ctx, config);
    // 2. HTTP 路由（浏览器面板数据通道；webServer 是可选能力，headless 自动跳过）
    const routes = makeScheduleRoutes(gateway);
    ctx.inject(['webServer'], (httpCtx) => {
        httpCtx.effect(() => {
            const disposers = routes.map((route) => httpCtx.webServer.register(route));
            return () => {
                for (const dispose of disposers)
                    dispose();
            };
        }, 'schedule-tasks: routes');
    });
}
