import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
/**
 * 定时任务面板：侧边栏底部按钮（wide 行 / rail 图标）+ 浮层面板。
 * 能力：任务列表（名称/cron/状态/下次触发/上次结果）、新建/编辑/启停/删除/
 * 手动触发、执行日志。打开时每 5s 轮询宿主刷新。
 */
import { useEffect, useMemo, useState } from 'react';
import { IconCheckOutline16, IconCloseOutline16, IconPlayOutline16, IconTrashOutline16, Tooltip } from '@deepseek-ai/dsh-client-ui-primitives';
import css from './ScheduleTasksPanel.module.css';
/** 把时间戳格式化为本地可读文本。 */
function formatTime(value) {
    if (value === undefined)
        return '—';
    return new Date(value).toLocaleString();
}
/** 最近一次执行结果的徽标文案。 */
function resultLabel(entry, t) {
    if (entry === undefined)
        return '';
    return entry.ok ? t('task.result.ok') : t('task.result.fail');
}
/** 初始化一个空编辑器。 */
function emptyEditor() {
    return { mode: 'create', name: '', cron: '', action: { kind: 'notify', message: '' } };
}
/** 编辑器主区：名称 + cron + 动作类型与内容。 */
function TaskEditor({ editor, t, onSave, onCancel, }) {
    const [name, setName] = useState(editor.name);
    const [cron, setCron] = useState(editor.cron);
    const [action, setAction] = useState(editor.action);
    const submit = (event) => {
        event.preventDefault();
        onSave({ name, cron, action });
    };
    return (_jsxs("form", { className: css.editor, onSubmit: submit, "data-schedule-tasks-editor": editor.mode, children: [_jsxs("label", { className: css.field, children: [_jsx("span", { children: t('field.name') }), _jsx("input", { value: name, onChange: (event) => { setName(event.target.value); }, placeholder: t('field.namePlaceholder'), required: true })] }), _jsxs("label", { className: css.field, children: [_jsx("span", { children: t('field.cron') }), _jsx("input", { value: cron, onChange: (event) => { setCron(event.target.value); }, placeholder: t('field.cronPlaceholder'), required: true }), _jsx("span", { className: css.fieldHint, children: t('field.cronHint') })] }), _jsxs("div", { className: css.field, role: "group", "aria-label": t('field.action'), children: [_jsx("span", { children: t('field.action') }), _jsxs("div", { className: css.actionKindRow, children: [_jsx("button", { type: "button", className: action.kind === 'shell' ? css.kindActive : css.kindInactive, onClick: () => { setAction(action.kind === 'shell' ? action : { kind: 'shell', command: '' }); }, children: t('actionKind.shell') }), _jsx("button", { type: "button", className: action.kind === 'notify' ? css.kindActive : css.kindInactive, onClick: () => { setAction(action.kind === 'notify' ? action : { kind: 'notify', message: '' }); }, children: t('actionKind.notify') })] }), action.kind === 'shell' ? (_jsx("textarea", { value: action.command, onChange: (event) => { setAction({ kind: 'shell', command: event.target.value }); }, placeholder: t('actionKind.shellPlaceholder'), rows: 2, required: true })) : (_jsx("input", { value: action.message, onChange: (event) => { setAction({ kind: 'notify', message: event.target.value }); }, placeholder: t('actionKind.notifyPlaceholder'), required: true }))] }), _jsxs("div", { className: css.editorActions, children: [_jsx("button", { type: "button", className: css.ghostButton, onClick: onCancel, children: t('action.cancel') }), _jsx("button", { type: "submit", className: css.primaryButton, children: t('action.save') })] })] }));
}
/** 单条任务的执行日志（最近 5 条）。 */
function TaskLogs({ task, t }) {
    const logs = task.logs.slice(-5);
    return (_jsxs("details", { className: css.logs, children: [_jsx("summary", { children: t('task.logs', { count: logs.length }) }), logs.length === 0 ? (_jsx("p", { className: css.logsEmpty, children: t('task.noLogs') })) : (_jsx("ul", { className: css.logsList, children: logs.map((entry) => (_jsxs("li", { className: entry.ok ? css.logOk : css.logFail, children: [_jsx("span", { className: css.logTime, children: formatTime(entry.at) }), _jsx("span", { className: css.logBadge, children: entry.ok ? t('task.result.ok') : t('task.result.fail') }), _jsx("span", { className: css.logDetail, children: entry.detail }), _jsx("span", { className: css.logDuration, children: t('task.duration', { ms: entry.durationMs }) })] }, entry.id))) }))] }));
}
/** 渲染一个任务行。 */
function TaskRow({ task, t, pending, actionError, onToggle, onRunNow, onEdit, onDelete, }) {
    const [confirming, setConfirming] = useState(false);
    const last = task.lastResult;
    return (_jsxs("li", { className: css.row, "data-schedule-task": task.id, "data-enabled": task.enabled || undefined, children: [_jsxs("div", { className: css.rowHead, children: [_jsx("span", { className: css.rowName, children: task.name }), _jsx("span", { className: task.enabled ? css.statusOn : css.statusOff, children: task.enabled ? t('status.enabled') : t('status.disabled') })] }), _jsxs("div", { className: css.rowCron, children: [_jsx("code", { children: task.cron }), _jsx("span", { className: css.rowActionKind, children: task.action.kind === 'shell' ? 'shell' : 'notify' })] }), _jsxs("div", { className: css.rowDetail, children: [_jsxs("span", { className: css.rowMeta, children: [t('task.nextRun'), ": ", task.nextRunAt === null ? t('status.noSchedule') : formatTime(task.nextRunAt)] }), _jsxs("span", { className: css.rowMeta, children: [t('task.lastRun'), ": ", task.lastRunAt === undefined ? t('task.never') : formatTime(task.lastRunAt)] }), last !== undefined && (_jsx("span", { className: last.ok ? css.resultOk : css.resultFail, children: resultLabel(last, t) }))] }), _jsxs("div", { className: css.rowActions, children: [_jsx(Tooltip, { label: t('action.runNow'), side: "bottom", delayMs: 500, children: _jsx("button", { type: "button", className: css.actionButton, disabled: pending, onClick: onRunNow, "aria-label": t('action.runNow'), children: _jsx(IconPlayOutline16, { size: 14 }) }) }), _jsx(Tooltip, { label: task.enabled ? t('action.toggleOff') : t('action.toggleOn'), side: "bottom", delayMs: 500, children: _jsx("button", { type: "button", className: css.actionButton, disabled: pending, onClick: onToggle, "aria-label": task.enabled ? t('action.toggleOff') : t('action.toggleOn'), children: task.enabled ? _jsx(IconCloseOutline16, { size: 14 }) : _jsx(IconCheckOutline16, { size: 14 }) }) }), _jsx(Tooltip, { label: t('action.edit'), side: "bottom", delayMs: 500, children: _jsx("button", { type: "button", className: css.actionButton, disabled: pending, onClick: onEdit, "aria-label": t('action.edit'), children: _jsx("span", { className: css.editGlyph, "aria-hidden": true, children: "\u270E" }) }) }), _jsx(Tooltip, { label: t('action.delete'), side: "bottom", delayMs: 500, children: _jsx("button", { type: "button", className: css.actionButton, disabled: pending, onClick: () => {
                                if (confirming) {
                                    setConfirming(false);
                                    onDelete();
                                }
                                else {
                                    setConfirming(true);
                                    window.setTimeout(() => { setConfirming(false); }, 3000);
                                }
                            }, "aria-label": t('action.delete'), "data-confirming": confirming || undefined, children: _jsx(IconTrashOutline16, { size: 14 }) }) })] }), confirming && _jsx("p", { className: css.confirmNote, role: "alert", children: t('action.confirmDelete') }), actionError !== undefined && _jsx("p", { className: css.rowError, role: "alert", children: actionError }), _jsx(TaskLogs, { task: task, t: t })] }));
}
/** 侧边栏底部定时任务入口与浮层面板。 */
export function ScheduleTasksPanel({ wide, useTasks, onCreate, onUpdate, onToggle, onDelete, onRunNow, onRefresh, t, }) {
    const snapshot = useTasks(value => value);
    const [open, setOpen] = useState(false);
    const [editor, setEditor] = useState(null);
    const [pending, setPending] = useState(false);
    const [operationError, setOperationError] = useState(undefined);
    // 打开时轮询宿主（第一版不做事件推送，5s 间隔足够调度场景）。
    useEffect(() => {
        if (!open)
            return undefined;
        onRefresh();
        const timer = window.setInterval(() => { onRefresh(); }, 5000);
        return () => { window.clearInterval(timer); };
    }, [open, onRefresh]);
    const enabledCount = useMemo(() => snapshot.tasks.filter(task => task.enabled).length, [snapshot.tasks]);
    const runAction = async (operation) => {
        if (pending)
            return false;
        setPending(true);
        setOperationError(undefined);
        try {
            const result = await operation();
            if (result !== null && typeof result === 'object'
                && 'ok' in result && result.ok === false) {
                const error = result.error;
                setOperationError(error?.message ?? 'operation failed');
                return false;
            }
            return true;
        }
        catch (error) {
            setOperationError(error instanceof Error ? error.message : String(error));
            return false;
        }
        finally {
            setPending(false);
            onRefresh();
        }
    };
    const saveEditor = (input) => {
        if (editor === null)
            return;
        void runAction(() => editor.mode === 'create'
            ? onCreate(input)
            : onUpdate(editor.taskId, {
                name: input.name,
                cron: input.cron,
                action: input.action,
            })).then((saved) => {
            if (saved)
                setEditor(null);
        });
    };
    const enabledTasks = snapshot.tasks.length;
    return (_jsxs("div", { className: wide ? css.layer : `${css.layer} ${css.rail}`, children: [open && (_jsxs("section", { className: css.panel, "data-schedule-tasks-panel": true, "aria-label": t('panel.title'), children: [_jsxs("header", { className: css.header, children: [_jsx("span", { className: css.title, children: t('panel.title') }), _jsx("button", { type: "button", className: css.ghostButton, onClick: () => { setEditor(null); setOpen(false); }, "aria-label": t('action.cancel'), children: _jsx(IconCloseOutline16, { size: 14 }) })] }), _jsxs("div", { className: css.body, children: [snapshot.error !== undefined && (_jsx("p", { className: css.readError, role: "alert", children: t('panel.readFailed', { message: snapshot.error }) })), !snapshot.read && snapshot.error === undefined && (_jsx("p", { className: css.note, children: t('panel.loading') })), snapshot.read && enabledTasks === 0 && editor === null && (_jsx("p", { className: css.note, children: t('panel.empty') })), editor !== null && (_jsx(TaskEditor, { editor: editor, t: t, onSave: saveEditor, onCancel: () => { setEditor(null); } })), operationError !== undefined && (_jsx("p", { className: css.readError, role: "alert", children: t('panel.operationFailed', { message: operationError }) })), enabledTasks > 0 && (_jsx("ul", { className: css.rows, children: snapshot.tasks.map(task => (_jsx(TaskRow, { task: task, t: t, pending: pending, actionError: undefined, onToggle: () => { void runAction(() => onToggle(task.id, !task.enabled)); }, onRunNow: () => { void runAction(() => onRunNow(task.id)); }, onEdit: () => {
                                        setEditor({
                                            mode: 'edit', taskId: task.id, name: task.name, cron: task.cron, action: task.action,
                                        });
                                    }, onDelete: () => { void runAction(() => onDelete(task.id)); } }, task.id))) })), editor === null && (_jsx("div", { className: css.newRow, children: _jsx("button", { type: "button", className: css.primaryButton, disabled: pending, onClick: () => { setEditor(emptyEditor()); }, children: t('action.newTask') }) }))] })] })), _jsx("div", { className: css.footerButtons, children: _jsxs("button", { type: "button", className: css.badge, "data-schedule-tasks-badge": enabledTasks, "data-active": open || undefined, "aria-label": t('panel.triggerAria'), "aria-expanded": open, onClick: () => { setOpen(value => !value); }, children: [_jsx("span", { className: css.clockGlyph, "aria-hidden": true, children: "\u23F1" }), wide && (_jsxs(_Fragment, { children: [_jsx("span", { className: css.badgeLabel, children: t('panel.trigger') }), _jsx("span", { className: css.badgeCount, children: t('panel.enabledCount', { count: enabledCount }) })] }))] }) })] }));
}
