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
    // Let Cordis invoke Service.init and own the service/timer lifecycle.
    // Constructing a Service directly registers it but does not initialize it.
    ctx.plugin(ScheduleTasksGateway, ScheduleTasksGateway.Config(config));
    ctx.inject(['scheduleTasks', 'webServer'], (httpCtx) => {
        const routes = makeScheduleRoutes(httpCtx.scheduleTasks);
        httpCtx.effect(() => {
            const disposers = routes.map((route) => httpCtx.webServer.register(route));
            return () => {
                for (const dispose of disposers)
                    dispose();
            };
        }, 'schedule-tasks: routes');
    });
}
