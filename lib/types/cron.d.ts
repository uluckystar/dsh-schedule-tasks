/**
 * 自研 cron 解析与下次触发时间计算（5 段式：分 时 日 月 周）。
 * 纯函数、零依赖，供 host 调度循环与离线验证使用。
 *
 * 支持的字段语法（每段独立）：
 * - `*`：任意值
 * - `?`：仅日/周字段可用，等价 `*`（Quartz 兼容子集）
 * - `a`：单个取值
 * - `a-b`：闭区间
 * - 斜杠步进（如 `*\/5`、`a-b\/5`）
 * - `a,b,c`：列表
 * - 周字段额外支持三字母英文名（SUN..SAT）与名字区间（如 MON-FRI）
 *
 * 第一版不支持 L / W / #（Quartz 扩展），遇到即报错。
 * 日与周字段同时受限时按标准 cron 的“或”语义匹配。
 */
/** 一段字段的解析结果：null 表示 `*`/`?`（任意），否则为允许取值集合。 */
export type CronField = ReadonlySet<number> | null;
/** 一条解析成功的 cron 计划。 */
export interface CronSchedule {
    readonly minute: CronField;
    readonly hour: CronField;
    readonly dayOfMonth: CronField;
    readonly month: CronField;
    readonly dayOfWeek: CronField;
}
/** 解析失败的描述（cron 表达式 + 失败原因，直接进 UI 报错）。 */
export interface CronParseFailure {
    readonly ok: false;
    readonly message: string;
}
/** 解析成功携带计划对象。 */
export interface CronParseSuccess {
    readonly ok: true;
    readonly schedule: CronSchedule;
}
export type CronParseResult = CronParseFailure | CronParseSuccess;
/**
 * 解析 5 段式 cron 表达式。
 * @param expression - 形如 `分 时 日 月 周` 的表达式（多余空白容忍）。
 * @returns 计划对象或明确失败。
 */
export declare function parseCron(expression: string): CronParseResult;
/**
 * 判断一个时间点是否命中计划（本地时间语义）。
 * @param date - 待判断时刻。
 * @param schedule - 解析后的计划。
 * @returns 是否命中。
 */
export declare function matchesCron(date: Date, schedule: CronSchedule): boolean;
/**
 * 计算严格晚于 `from` 的下一次命中时刻。
 * @param schedule - 解析后的计划。
 * @param from - 起始时刻（通常为 now）。
 * @returns 下次命中时刻；扫描窗口内无命中返回 null。
 */
export declare function nextRunAt(schedule: CronSchedule, from: Date): Date | null;
/**
 * 解析并立即计算下次触发时间（便捷入口）。
 * @param expression - cron 表达式。
 * @param from - 起始时刻。
 * @returns 计划与下次触发时间，或失败。
 */
export declare function parseAndComputeNextRun(expression: string, from: Date): CronParseSuccess & {
    readonly nextRunAt: Date | null;
} | CronParseFailure;
