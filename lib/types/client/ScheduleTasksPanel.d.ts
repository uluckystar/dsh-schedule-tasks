/**
 * 定时任务面板：侧边栏底部按钮（wide 行 / rail 图标）+ 浮层面板。
 * 能力：任务列表（名称/cron/状态/下次触发/上次结果）、新建/编辑/启停/删除/
 * 手动触发、执行日志。打开时每 5s 轮询宿主刷新。
 */
import type { InjectFace, PropsLocale, PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots';
import type { ScheduleTasksFace } from './face.ts';
/** 面板 props：槽运行时 + 注入面 + locale。 */
export type ScheduleTasksPanelProps = PropsRuntime<'sidebar.footer.action'> & InjectFace<ScheduleTasksFace> & PropsLocale<'scheduleTasks'>;
/** 侧边栏底部定时任务入口与浮层面板。 */
export declare function ScheduleTasksPanel({ wide, useTasks, onCreate, onUpdate, onToggle, onDelete, onRunNow, onRefresh, t, }: ScheduleTasksPanelProps): import("react").JSX.Element;
