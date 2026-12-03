window.__ModuleLoader__.load({
	id: "mydsh-dsh-schedule-tasks",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react_jsx_runtime = require("react/jsx-runtime");
		let react = require("react");
		let _deepseek_ai_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");
		//#region \0dsh-css:/tmp/mydsh-packages-20261023/mydsh-dsh-schedule-tasks-0.1.1/package/src/client/ScheduleTasksPanel.module.css.mjs
		const css = ".CoYBSW_layer{flex:none;align-items:center;width:100%;height:49px;margin:8px 0 0;display:flex;position:relative}.CoYBSW_footerButtons{align-items:center;width:100%;display:flex}.CoYBSW_badge{width:100%;height:49px;color:var(--dsw-alias-label-primary);cursor:pointer;background:0 0;border:none;border-radius:12px;align-items:center;gap:8px;padding:0 8px 0 6px;font-family:inherit;font-size:14px;display:inline-flex;overflow:hidden}.CoYBSW_badge:hover{background:var(--dsw-alias-interactive-bg-hover-solid)}.CoYBSW_badge[data-active]{background:var(--dsw-alias-interactive-bg-hover)}.CoYBSW_clockGlyph{flex:none;font-size:16px;line-height:1}.CoYBSW_badgeLabel{text-overflow:ellipsis;white-space:nowrap;min-width:0;overflow:hidden}.CoYBSW_badgeCount{color:var(--dsw-alias-label-tertiary);font-variant-numeric:tabular-nums;flex:none;margin-left:auto;font-size:12px;line-height:16px}.CoYBSW_layer.CoYBSW_rail{width:36px;height:36px;margin:0}.CoYBSW_rail .CoYBSW_badge{border-radius:50%;justify-content:center;gap:0;width:36px;height:36px;padding:0}.CoYBSW_rail .CoYBSW_footerButtons{flex-direction:column;gap:2px}.CoYBSW_panel{z-index:30;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-base);width:440px;max-width:calc(100vw - 24px);max-height:62vh;box-shadow:var(--dsw-shadow-lv2);--dsh-scrollbar-thumb:var(--dsw-alias-scrollbar-bg-l2);--dsh-scrollbar-thumb-hover:var(--dsw-alias-scrollbar-hover-l2);border-radius:12px;flex-direction:column;display:flex;position:fixed;bottom:128px;left:12px;overflow:hidden}.CoYBSW_header{box-sizing:border-box;border-bottom:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-base);flex:none;justify-content:space-between;align-items:center;min-height:44px;padding:10px 12px;display:flex}.CoYBSW_body{flex:1;min-height:0;padding:4px 12px 12px;overflow-y:auto}.CoYBSW_title{color:var(--dsw-alias-label-primary);font-size:13px;font-weight:600}.CoYBSW_note{color:var(--dsw-alias-label-tertiary);margin:12px 0;font-size:13px}.CoYBSW_readError,.CoYBSW_rowError{color:var(--dsw-alias-label-danger);margin:8px 0;font-size:12px}.CoYBSW_rows{flex-direction:column;gap:8px;margin:0;padding:0;list-style:none;display:flex}.CoYBSW_row{border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-raised);border-radius:10px;flex-direction:column;gap:6px;padding:10px;display:flex}.CoYBSW_row[data-enabled]{border-color:var(--dsw-alias-border-l1)}.CoYBSW_rowHead{justify-content:space-between;align-items:center;gap:8px;display:flex}.CoYBSW_rowName{text-overflow:ellipsis;white-space:nowrap;min-width:0;color:var(--dsw-alias-label-primary);font-size:13px;font-weight:600;overflow:hidden}.CoYBSW_statusOn{color:var(--dsw-alias-label-success);background:var(--dsw-alias-status-bg-success);border-radius:999px;flex:none;padding:0 6px;font-size:11px;line-height:16px}.CoYBSW_statusOff{color:var(--dsw-alias-label-tertiary);background:var(--dsw-alias-status-bg-muted);border-radius:999px;flex:none;padding:0 6px;font-size:11px;line-height:16px}.CoYBSW_rowCron{align-items:center;gap:8px;font-size:12px;display:flex}.CoYBSW_rowCron code{font-family:var(--dsh-font-mono,ui-monospace, SFMono-Regular, Menlo, monospace);color:var(--dsw-alias-label-secondary);background:var(--dsw-alias-bg-input);border-radius:6px;padding:1px 6px}.CoYBSW_rowActionKind{color:var(--dsw-alias-label-tertiary);font-size:11px}.CoYBSW_rowDetail{flex-wrap:wrap;align-items:center;gap:4px 10px;font-size:12px;display:flex}.CoYBSW_rowMeta{color:var(--dsw-alias-label-secondary)}.CoYBSW_resultOk{color:var(--dsw-alias-label-success)}.CoYBSW_resultFail{color:var(--dsw-alias-label-danger)}.CoYBSW_rowActions{align-items:center;gap:4px;display:flex}.CoYBSW_actionButton{width:26px;height:26px;color:var(--dsw-alias-label-secondary);cursor:pointer;background:0 0;border:none;border-radius:8px;justify-content:center;align-items:center;display:inline-flex}.CoYBSW_actionButton:hover{background:var(--dsw-alias-interactive-bg-hover-solid)}.CoYBSW_actionButton:disabled{opacity:.5;cursor:default}.CoYBSW_editGlyph{font-size:13px;line-height:1}.CoYBSW_confirmNote{color:var(--dsw-alias-label-warning);margin:0;font-size:12px}.CoYBSW_logs{color:var(--dsw-alias-label-secondary);font-size:12px}.CoYBSW_logs summary{cursor:pointer;color:var(--dsw-alias-label-tertiary)}.CoYBSW_logsEmpty{color:var(--dsw-alias-label-tertiary);margin:6px 0 0}.CoYBSW_logsList{flex-direction:column;gap:4px;margin:6px 0 0;padding:0;list-style:none;display:flex}.CoYBSW_logsList li{grid-template-columns:auto auto 1fr auto;align-items:baseline;gap:8px;display:grid}.CoYBSW_logTime{color:var(--dsw-alias-label-tertiary);font-variant-numeric:tabular-nums}.CoYBSW_logBadge{font-size:11px}.CoYBSW_logOk .CoYBSW_logBadge{color:var(--dsw-alias-label-success)}.CoYBSW_logFail .CoYBSW_logBadge{color:var(--dsw-alias-label-danger)}.CoYBSW_logDetail{text-overflow:ellipsis;white-space:nowrap;min-width:0;overflow:hidden}.CoYBSW_logDuration{color:var(--dsw-alias-label-tertiary);font-variant-numeric:tabular-nums}.CoYBSW_newRow{margin-top:10px}.CoYBSW_editor{flex-direction:column;gap:10px;padding:10px 0 4px;display:flex}.CoYBSW_field{color:var(--dsw-alias-label-secondary);flex-direction:column;gap:4px;font-size:12px;display:flex}.CoYBSW_field input,.CoYBSW_field textarea{box-sizing:border-box;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-input);width:100%;color:var(--dsw-alias-label-primary);border-radius:8px;padding:6px 8px;font-family:inherit;font-size:13px}.CoYBSW_field input:focus,.CoYBSW_field textarea:focus{border-color:var(--dsw-alias-border-focus);outline:none}.CoYBSW_fieldHint{color:var(--dsw-alias-label-tertiary);font-size:11px}.CoYBSW_actionKindRow{gap:6px;display:flex}.CoYBSW_kindActive,.CoYBSW_kindInactive{border:1px solid var(--dsw-alias-border-l2);cursor:pointer;background:var(--dsw-alias-bg-input);color:var(--dsw-alias-label-secondary);border-radius:8px;flex:1;padding:6px 8px;font-size:12px}.CoYBSW_kindActive{border-color:var(--dsw-alias-border-focus);color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-hover)}.CoYBSW_editorActions{justify-content:flex-end;gap:8px;display:flex}.CoYBSW_primaryButton,.CoYBSW_ghostButton{cursor:pointer;border-radius:8px;padding:6px 12px;font-size:13px}.CoYBSW_primaryButton{background:var(--dsw-alias-interactive-bg-primary);color:var(--dsw-alias-label-on-primary);border:none}.CoYBSW_primaryButton:hover{background:var(--dsw-alias-interactive-bg-primary-hover)}.CoYBSW_primaryButton:disabled{opacity:.5;cursor:default}.CoYBSW_ghostButton{border:1px solid var(--dsw-alias-border-l2);color:var(--dsw-alias-label-secondary);background:0 0}.CoYBSW_ghostButton:hover{background:var(--dsw-alias-interactive-bg-hover-solid)}";
		const tagId = "mydsh-dsh-schedule-tasks/ScheduleTasksPanel.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "mydsh-dsh-schedule-tasks";
			tag.dataset.pluginCss = tagId;
			tag.textContent = css;
			document.head.appendChild(tag);
		}
		var ScheduleTasksPanel_module_css_default = {
			"body": "CoYBSW_body",
			"clockGlyph": "CoYBSW_clockGlyph",
			"badgeCount": "CoYBSW_badgeCount",
			"rowName": "CoYBSW_rowName",
			"actionButton": "CoYBSW_actionButton",
			"confirmNote": "CoYBSW_confirmNote",
			"logsList": "CoYBSW_logsList",
			"logTime": "CoYBSW_logTime",
			"logs": "CoYBSW_logs",
			"logDetail": "CoYBSW_logDetail",
			"newRow": "CoYBSW_newRow",
			"badgeLabel": "CoYBSW_badgeLabel",
			"rail": "CoYBSW_rail",
			"field": "CoYBSW_field",
			"fieldHint": "CoYBSW_fieldHint",
			"actionKindRow": "CoYBSW_actionKindRow",
			"kindActive": "CoYBSW_kindActive",
			"footerButtons": "CoYBSW_footerButtons",
			"logFail": "CoYBSW_logFail",
			"logOk": "CoYBSW_logOk",
			"rows": "CoYBSW_rows",
			"readError": "CoYBSW_readError",
			"badge": "CoYBSW_badge",
			"panel": "CoYBSW_panel",
			"editor": "CoYBSW_editor",
			"kindInactive": "CoYBSW_kindInactive",
			"row": "CoYBSW_row",
			"logDuration": "CoYBSW_logDuration",
			"rowActions": "CoYBSW_rowActions",
			"logsEmpty": "CoYBSW_logsEmpty",
			"rowActionKind": "CoYBSW_rowActionKind",
			"resultOk": "CoYBSW_resultOk",
			"primaryButton": "CoYBSW_primaryButton",
			"ghostButton": "CoYBSW_ghostButton",
			"layer": "CoYBSW_layer",
			"title": "CoYBSW_title",
			"statusOff": "CoYBSW_statusOff",
			"rowCron": "CoYBSW_rowCron",
			"rowMeta": "CoYBSW_rowMeta",
			"editGlyph": "CoYBSW_editGlyph",
			"editorActions": "CoYBSW_editorActions",
			"logBadge": "CoYBSW_logBadge",
			"rowDetail": "CoYBSW_rowDetail",
			"rowError": "CoYBSW_rowError",
			"resultFail": "CoYBSW_resultFail",
			"header": "CoYBSW_header",
			"rowHead": "CoYBSW_rowHead",
			"statusOn": "CoYBSW_statusOn",
			"note": "CoYBSW_note"
		};
		//#endregion
		//#region lib/client/ScheduleTasksPanel.js
		/**
		* 定时任务面板：侧边栏底部按钮（wide 行 / rail 图标）+ 浮层面板。
		* 能力：任务列表（名称/cron/状态/下次触发/上次结果）、新建/编辑/启停/删除/
		* 手动触发、执行日志。打开时每 5s 轮询宿主刷新。
		*/
		/** 把时间戳格式化为本地可读文本。 */
		function formatTime(value) {
			if (value === void 0) return "—";
			return new Date(value).toLocaleString();
		}
		/** 最近一次执行结果的徽标文案。 */
		function resultLabel(entry, t) {
			if (entry === void 0) return "";
			return entry.ok ? t("task.result.ok") : t("task.result.fail");
		}
		/** 初始化一个空编辑器。 */
		function emptyEditor() {
			return {
				mode: "create",
				name: "",
				cron: "",
				action: {
					kind: "notify",
					message: ""
				}
			};
		}
		/** 编辑器主区：名称 + cron + 动作类型与内容。 */
		function TaskEditor({ editor, t, onSave, onCancel }) {
			const [name, setName] = (0, react.useState)(editor.name);
			const [cron, setCron] = (0, react.useState)(editor.cron);
			const [action, setAction] = (0, react.useState)(editor.action);
			const submit = (event) => {
				event.preventDefault();
				onSave({
					name,
					cron,
					action
				});
			};
			return (0, react_jsx_runtime.jsxs)("form", {
				className: ScheduleTasksPanel_module_css_default.editor,
				onSubmit: submit,
				"data-schedule-tasks-editor": editor.mode,
				children: [
					(0, react_jsx_runtime.jsxs)("label", {
						className: ScheduleTasksPanel_module_css_default.field,
						children: [(0, react_jsx_runtime.jsx)("span", { children: t("field.name") }), (0, react_jsx_runtime.jsx)("input", {
							value: name,
							onChange: (event) => {
								setName(event.target.value);
							},
							placeholder: t("field.namePlaceholder"),
							required: true
						})]
					}),
					(0, react_jsx_runtime.jsxs)("label", {
						className: ScheduleTasksPanel_module_css_default.field,
						children: [
							(0, react_jsx_runtime.jsx)("span", { children: t("field.cron") }),
							(0, react_jsx_runtime.jsx)("input", {
								value: cron,
								onChange: (event) => {
									setCron(event.target.value);
								},
								placeholder: t("field.cronPlaceholder"),
								required: true
							}),
							(0, react_jsx_runtime.jsx)("span", {
								className: ScheduleTasksPanel_module_css_default.fieldHint,
								children: t("field.cronHint")
							})
						]
					}),
					(0, react_jsx_runtime.jsxs)("div", {
						className: ScheduleTasksPanel_module_css_default.field,
						role: "group",
						"aria-label": t("field.action"),
						children: [
							(0, react_jsx_runtime.jsx)("span", { children: t("field.action") }),
							(0, react_jsx_runtime.jsxs)("div", {
								className: ScheduleTasksPanel_module_css_default.actionKindRow,
								children: [(0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: action.kind === "shell" ? ScheduleTasksPanel_module_css_default.kindActive : ScheduleTasksPanel_module_css_default.kindInactive,
									onClick: () => {
										setAction(action.kind === "shell" ? action : {
											kind: "shell",
											command: ""
										});
									},
									children: t("actionKind.shell")
								}), (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: action.kind === "notify" ? ScheduleTasksPanel_module_css_default.kindActive : ScheduleTasksPanel_module_css_default.kindInactive,
									onClick: () => {
										setAction(action.kind === "notify" ? action : {
											kind: "notify",
											message: ""
										});
									},
									children: t("actionKind.notify")
								})]
							}),
							action.kind === "shell" ? (0, react_jsx_runtime.jsx)("textarea", {
								value: action.command,
								onChange: (event) => {
									setAction({
										kind: "shell",
										command: event.target.value
									});
								},
								placeholder: t("actionKind.shellPlaceholder"),
								rows: 2,
								required: true
							}) : (0, react_jsx_runtime.jsx)("input", {
								value: action.message,
								onChange: (event) => {
									setAction({
										kind: "notify",
										message: event.target.value
									});
								},
								placeholder: t("actionKind.notifyPlaceholder"),
								required: true
							})
						]
					}),
					(0, react_jsx_runtime.jsxs)("div", {
						className: ScheduleTasksPanel_module_css_default.editorActions,
						children: [(0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: ScheduleTasksPanel_module_css_default.ghostButton,
							onClick: onCancel,
							children: t("action.cancel")
						}), (0, react_jsx_runtime.jsx)("button", {
							type: "submit",
							className: ScheduleTasksPanel_module_css_default.primaryButton,
							children: t("action.save")
						})]
					})
				]
			});
		}
		/** 单条任务的执行日志（最近 5 条）。 */
		function TaskLogs({ task, t }) {
			const logs = task.logs.slice(-5);
			return (0, react_jsx_runtime.jsxs)("details", {
				className: ScheduleTasksPanel_module_css_default.logs,
				children: [(0, react_jsx_runtime.jsx)("summary", { children: t("task.logs", { count: logs.length }) }), logs.length === 0 ? (0, react_jsx_runtime.jsx)("p", {
					className: ScheduleTasksPanel_module_css_default.logsEmpty,
					children: t("task.noLogs")
				}) : (0, react_jsx_runtime.jsx)("ul", {
					className: ScheduleTasksPanel_module_css_default.logsList,
					children: logs.map((entry) => (0, react_jsx_runtime.jsxs)("li", {
						className: entry.ok ? ScheduleTasksPanel_module_css_default.logOk : ScheduleTasksPanel_module_css_default.logFail,
						children: [
							(0, react_jsx_runtime.jsx)("span", {
								className: ScheduleTasksPanel_module_css_default.logTime,
								children: formatTime(entry.at)
							}),
							(0, react_jsx_runtime.jsx)("span", {
								className: ScheduleTasksPanel_module_css_default.logBadge,
								children: entry.ok ? t("task.result.ok") : t("task.result.fail")
							}),
							(0, react_jsx_runtime.jsx)("span", {
								className: ScheduleTasksPanel_module_css_default.logDetail,
								children: entry.detail
							}),
							(0, react_jsx_runtime.jsx)("span", {
								className: ScheduleTasksPanel_module_css_default.logDuration,
								children: t("task.duration", { ms: entry.durationMs })
							})
						]
					}, entry.id))
				})]
			});
		}
		/** 渲染一个任务行。 */
		function TaskRow({ task, t, pending, actionError, onToggle, onRunNow, onEdit, onDelete }) {
			const [confirming, setConfirming] = (0, react.useState)(false);
			const last = task.lastResult;
			return (0, react_jsx_runtime.jsxs)("li", {
				className: ScheduleTasksPanel_module_css_default.row,
				"data-schedule-task": task.id,
				"data-enabled": task.enabled || void 0,
				children: [
					(0, react_jsx_runtime.jsxs)("div", {
						className: ScheduleTasksPanel_module_css_default.rowHead,
						children: [(0, react_jsx_runtime.jsx)("span", {
							className: ScheduleTasksPanel_module_css_default.rowName,
							children: task.name
						}), (0, react_jsx_runtime.jsx)("span", {
							className: task.enabled ? ScheduleTasksPanel_module_css_default.statusOn : ScheduleTasksPanel_module_css_default.statusOff,
							children: task.enabled ? t("status.enabled") : t("status.disabled")
						})]
					}),
					(0, react_jsx_runtime.jsxs)("div", {
						className: ScheduleTasksPanel_module_css_default.rowCron,
						children: [(0, react_jsx_runtime.jsx)("code", { children: task.cron }), (0, react_jsx_runtime.jsx)("span", {
							className: ScheduleTasksPanel_module_css_default.rowActionKind,
							children: task.action.kind === "shell" ? "shell" : "notify"
						})]
					}),
					(0, react_jsx_runtime.jsxs)("div", {
						className: ScheduleTasksPanel_module_css_default.rowDetail,
						children: [
							(0, react_jsx_runtime.jsxs)("span", {
								className: ScheduleTasksPanel_module_css_default.rowMeta,
								children: [
									t("task.nextRun"),
									": ",
									task.nextRunAt === null ? t("status.noSchedule") : formatTime(task.nextRunAt)
								]
							}),
							(0, react_jsx_runtime.jsxs)("span", {
								className: ScheduleTasksPanel_module_css_default.rowMeta,
								children: [
									t("task.lastRun"),
									": ",
									task.lastRunAt === void 0 ? t("task.never") : formatTime(task.lastRunAt)
								]
							}),
							last !== void 0 && (0, react_jsx_runtime.jsx)("span", {
								className: last.ok ? ScheduleTasksPanel_module_css_default.resultOk : ScheduleTasksPanel_module_css_default.resultFail,
								children: resultLabel(last, t)
							})
						]
					}),
					(0, react_jsx_runtime.jsxs)("div", {
						className: ScheduleTasksPanel_module_css_default.rowActions,
						children: [
							(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Tooltip, {
								label: t("action.runNow"),
								side: "bottom",
								delayMs: 500,
								children: (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: ScheduleTasksPanel_module_css_default.actionButton,
									disabled: pending,
									onClick: onRunNow,
									"aria-label": t("action.runNow"),
									children: (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconPlayOutline16, { size: 14 })
								})
							}),
							(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Tooltip, {
								label: task.enabled ? t("action.toggleOff") : t("action.toggleOn"),
								side: "bottom",
								delayMs: 500,
								children: (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: ScheduleTasksPanel_module_css_default.actionButton,
									disabled: pending,
									onClick: onToggle,
									"aria-label": task.enabled ? t("action.toggleOff") : t("action.toggleOn"),
									children: task.enabled ? (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconCloseOutline16, { size: 14 }) : (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconCheckOutline16, { size: 14 })
								})
							}),
							(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Tooltip, {
								label: t("action.edit"),
								side: "bottom",
								delayMs: 500,
								children: (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: ScheduleTasksPanel_module_css_default.actionButton,
									disabled: pending,
									onClick: onEdit,
									"aria-label": t("action.edit"),
									children: (0, react_jsx_runtime.jsx)("span", {
										className: ScheduleTasksPanel_module_css_default.editGlyph,
										"aria-hidden": true,
										children: "✎"
									})
								})
							}),
							(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Tooltip, {
								label: t("action.delete"),
								side: "bottom",
								delayMs: 500,
								children: (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: ScheduleTasksPanel_module_css_default.actionButton,
									disabled: pending,
									onClick: () => {
										if (confirming) {
											setConfirming(false);
											onDelete();
										} else {
											setConfirming(true);
											window.setTimeout(() => {
												setConfirming(false);
											}, 3e3);
										}
									},
									"aria-label": t("action.delete"),
									"data-confirming": confirming || void 0,
									children: (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconTrashOutline16, { size: 14 })
								})
							})
						]
					}),
					confirming && (0, react_jsx_runtime.jsx)("p", {
						className: ScheduleTasksPanel_module_css_default.confirmNote,
						role: "alert",
						children: t("action.confirmDelete")
					}),
					actionError !== void 0 && (0, react_jsx_runtime.jsx)("p", {
						className: ScheduleTasksPanel_module_css_default.rowError,
						role: "alert",
						children: actionError
					}),
					(0, react_jsx_runtime.jsx)(TaskLogs, {
						task,
						t
					})
				]
			});
		}
		/** 侧边栏底部定时任务入口与浮层面板。 */
		function ScheduleTasksPanel({ wide, useTasks, onCreate, onUpdate, onToggle, onDelete, onRunNow, onRefresh, t }) {
			const snapshot = useTasks((value) => value);
			const [open, setOpen] = (0, react.useState)(false);
			const [editor, setEditor] = (0, react.useState)(null);
			const [pending, setPending] = (0, react.useState)(false);
			const [operationError, setOperationError] = (0, react.useState)(void 0);
			(0, react.useEffect)(() => {
				if (!open) return void 0;
				onRefresh();
				const timer = window.setInterval(() => {
					onRefresh();
				}, 5e3);
				return () => {
					window.clearInterval(timer);
				};
			}, [open, onRefresh]);
			const enabledCount = (0, react.useMemo)(() => snapshot.tasks.filter((task) => task.enabled).length, [snapshot.tasks]);
			const runAction = async (operation) => {
				if (pending) return false;
				setPending(true);
				setOperationError(void 0);
				try {
					const result = await operation();
					if (result !== null && typeof result === "object" && "ok" in result && result.ok === false) {
						const error = result.error;
						setOperationError(error?.message ?? "operation failed");
						return false;
					}
					return true;
				} catch (error) {
					setOperationError(error instanceof Error ? error.message : String(error));
					return false;
				} finally {
					setPending(false);
					onRefresh();
				}
			};
			const saveEditor = (input) => {
				if (editor === null) return;
				runAction(() => editor.mode === "create" ? onCreate(input) : onUpdate(editor.taskId, {
					name: input.name,
					cron: input.cron,
					action: input.action
				})).then((saved) => {
					if (saved) setEditor(null);
				});
			};
			const enabledTasks = snapshot.tasks.length;
			return (0, react_jsx_runtime.jsxs)("div", {
				className: wide ? ScheduleTasksPanel_module_css_default.layer : `${ScheduleTasksPanel_module_css_default.layer} ${ScheduleTasksPanel_module_css_default.rail}`,
				children: [open && (0, react_jsx_runtime.jsxs)("section", {
					className: ScheduleTasksPanel_module_css_default.panel,
					"data-schedule-tasks-panel": true,
					"aria-label": t("panel.title"),
					children: [(0, react_jsx_runtime.jsxs)("header", {
						className: ScheduleTasksPanel_module_css_default.header,
						children: [(0, react_jsx_runtime.jsx)("span", {
							className: ScheduleTasksPanel_module_css_default.title,
							children: t("panel.title")
						}), (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: ScheduleTasksPanel_module_css_default.ghostButton,
							onClick: () => {
								setEditor(null);
								setOpen(false);
							},
							"aria-label": t("action.cancel"),
							children: (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconCloseOutline16, { size: 14 })
						})]
					}), (0, react_jsx_runtime.jsxs)("div", {
						className: ScheduleTasksPanel_module_css_default.body,
						children: [
							snapshot.error !== void 0 && (0, react_jsx_runtime.jsx)("p", {
								className: ScheduleTasksPanel_module_css_default.readError,
								role: "alert",
								children: t("panel.readFailed", { message: snapshot.error })
							}),
							!snapshot.read && snapshot.error === void 0 && (0, react_jsx_runtime.jsx)("p", {
								className: ScheduleTasksPanel_module_css_default.note,
								children: t("panel.loading")
							}),
							snapshot.read && enabledTasks === 0 && editor === null && (0, react_jsx_runtime.jsx)("p", {
								className: ScheduleTasksPanel_module_css_default.note,
								children: t("panel.empty")
							}),
							editor !== null && (0, react_jsx_runtime.jsx)(TaskEditor, {
								editor,
								t,
								onSave: saveEditor,
								onCancel: () => {
									setEditor(null);
								}
							}),
							operationError !== void 0 && (0, react_jsx_runtime.jsx)("p", {
								className: ScheduleTasksPanel_module_css_default.readError,
								role: "alert",
								children: t("panel.operationFailed", { message: operationError })
							}),
							enabledTasks > 0 && (0, react_jsx_runtime.jsx)("ul", {
								className: ScheduleTasksPanel_module_css_default.rows,
								children: snapshot.tasks.map((task) => (0, react_jsx_runtime.jsx)(TaskRow, {
									task,
									t,
									pending,
									actionError: void 0,
									onToggle: () => {
										runAction(() => onToggle(task.id, !task.enabled));
									},
									onRunNow: () => {
										runAction(() => onRunNow(task.id));
									},
									onEdit: () => {
										setEditor({
											mode: "edit",
											taskId: task.id,
											name: task.name,
											cron: task.cron,
											action: task.action
										});
									},
									onDelete: () => {
										runAction(() => onDelete(task.id));
									}
								}, task.id))
							}),
							editor === null && (0, react_jsx_runtime.jsx)("div", {
								className: ScheduleTasksPanel_module_css_default.newRow,
								children: (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: ScheduleTasksPanel_module_css_default.primaryButton,
									disabled: pending,
									onClick: () => {
										setEditor(emptyEditor());
									},
									children: t("action.newTask")
								})
							})
						]
					})]
				}), (0, react_jsx_runtime.jsx)("div", {
					className: ScheduleTasksPanel_module_css_default.footerButtons,
					children: (0, react_jsx_runtime.jsxs)("button", {
						type: "button",
						className: ScheduleTasksPanel_module_css_default.badge,
						"data-schedule-tasks-badge": enabledTasks,
						"data-active": open || void 0,
						"aria-label": t("panel.triggerAria"),
						"aria-expanded": open,
						onClick: () => {
							setOpen((value) => !value);
						},
						children: [(0, react_jsx_runtime.jsx)("span", {
							className: ScheduleTasksPanel_module_css_default.clockGlyph,
							"aria-hidden": true,
							children: "⏱"
						}), wide && (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [(0, react_jsx_runtime.jsx)("span", {
							className: ScheduleTasksPanel_module_css_default.badgeLabel,
							children: t("panel.trigger")
						}), (0, react_jsx_runtime.jsx)("span", {
							className: ScheduleTasksPanel_module_css_default.badgeCount,
							children: t("panel.enabledCount", { count: enabledCount })
						})] })]
					})
				})]
			});
		}
		//#endregion
		//#region lib/client/api.js
		/** 宿主 API 前缀（与宿主 routes.ts 一致）。 */
		const API_PREFIX = "/api/schedule-tasks";
		/** 请求 JSON 并统一解信封。 */
		async function request(path, body) {
			try {
				const response = await fetch(`${API_PREFIX}${path}`, {
					method: body === void 0 ? "GET" : "POST",
					headers: body === void 0 ? void 0 : { "content-type": "application/json" },
					body: body === void 0 ? void 0 : JSON.stringify(body)
				});
				if (!response.ok) return {
					ok: false,
					error: {
						code: "http",
						message: `HTTP ${response.status}`
					}
				};
				const data = await response.json();
				if (typeof data !== "object" || data === null || !("ok" in data)) return {
					ok: false,
					error: {
						code: "bad-response",
						message: "宿主返回格式异常"
					}
				};
				return data;
			} catch (error) {
				return {
					ok: false,
					error: {
						code: "offline",
						message: `请求失败: ${error instanceof Error ? error.message : String(error)}`
					}
				};
			}
		}
		/** 任务列表。 */
		function listTasks() {
			return request("/list");
		}
		/** 新建任务。 */
		function createTask(input) {
			return request("/create", input);
		}
		/** 编辑任务。 */
		function updateTask(id, patch) {
			return request("/update", {
				id,
				patch
			});
		}
		/** 启停任务。 */
		function toggleTask(id, enabled) {
			return request("/toggle", {
				id,
				enabled
			});
		}
		/** 删除任务。 */
		function deleteTask(id) {
			return request("/delete", { id });
		}
		/** 手动触发任务。 */
		function runTaskNow(id) {
			return request("/run-now", { id });
		}
		//#endregion
		//#region lib/client/store.js
		/**
		* 任务列表快照源：宿主 `scheduleTasks.list()` 的最近一次读取。
		* 面板打开时轮询 refresh()（5s），动作成功后也 refresh()。
		* 读是 single-flight 的：并发轮询/连接重置不会叠读。
		*/
		/**
		* 创建任务列表快照源。
		* @param port - RPC 读取接缝。
		* @param onError - 读取失败上报（生产环境 console）。
		* @returns 可观察对象与读取触发器。
		*/
		function createTasksStore(port, onError) {
			const listeners = /* @__PURE__ */ new Set();
			let snapshot = {
				tasks: [],
				read: false
			};
			let inFlight;
			let generation = 0;
			const publish = (next) => {
				snapshot = next;
				for (const listener of [...listeners]) listener();
			};
			return {
				getSnapshot: () => snapshot,
				subscribe: (fn) => {
					listeners.add(fn);
					return () => {
						listeners.delete(fn);
					};
				},
				refresh: () => {
					if (inFlight !== void 0) return;
					const issued = generation;
					inFlight = port.list().then((answered) => {
						if (issued !== generation) return;
						if (!answered.ok) {
							onError(answered.error);
							publish({
								tasks: snapshot.tasks,
								read: snapshot.read,
								error: `${answered.error.code}: ${answered.error.message}`
							});
							return;
						}
						publish({
							tasks: answered.value,
							read: true
						});
					}, (error) => {
						if (issued !== generation) return;
						onError(error);
						publish({
							tasks: snapshot.tasks,
							read: snapshot.read,
							error: error instanceof Error ? error.message : String(error)
						});
					}).then(() => {
						if (issued === generation) inFlight = void 0;
					});
				},
				reset: () => {
					generation += 1;
					inFlight = void 0;
					publish({
						tasks: [],
						read: false
					});
				}
			};
		}
		//#endregion
		//#region lib/client/locales.js
		/** 定时任务面板 UI 字典。 */
		const NS = "scheduleTasks";
		/** 简体中文文案。 */
		const zh = {
			"panel.trigger": "定时任务",
			"panel.triggerAria": "定时任务面板",
			"panel.title": "定时任务",
			"panel.enabledCount": "{count} 个启用",
			"panel.empty": "还没有定时任务，点击「新建任务」创建",
			"panel.loading": "读取中…",
			"panel.readFailed": "读取任务失败：{message}",
			"panel.operationFailed": "操作失败：{message}",
			"action.newTask": "新建任务",
			"action.save": "保存",
			"action.cancel": "取消",
			"action.runNow": "立即执行",
			"action.toggleOn": "启用",
			"action.toggleOff": "停用",
			"action.edit": "编辑",
			"action.delete": "删除",
			"action.confirmDelete": "删除该任务？",
			"status.enabled": "启用",
			"status.disabled": "停用",
			"status.noSchedule": "无可排程",
			"field.name": "任务名称",
			"field.namePlaceholder": "例如：每日备份数据库",
			"field.cron": "Cron 表达式（分 时 日 月 周）",
			"field.cronPlaceholder": "例如：0 2 * * *（每天 02:00）",
			"field.cronHint": "支持 * ? a a-b */n a-b/n a,b,c；? 仅用于日/周字段",
			"field.action": "触发动作",
			"actionKind.shell": "执行 Shell 命令",
			"actionKind.shellPlaceholder": "例如：pg_dump mydb > /tmp/backup.sql",
			"actionKind.notify": "站内通知",
			"actionKind.notifyPlaceholder": "通知文案（显示在任务日志中）",
			"task.nextRun": "下次触发",
			"task.lastRun": "上次执行",
			"task.never": "从未执行",
			"task.logs": "执行日志（最近 {count} 条）",
			"task.noLogs": "暂无执行日志",
			"task.result.ok": "成功",
			"task.result.fail": "失败",
			"task.duration": "{ms}ms",
			"time.justNow": "刚刚"
		};
		/** English copy (mirror keys). */
		const en = {
			"panel.trigger": "Scheduled Tasks",
			"panel.triggerAria": "Scheduled tasks panel",
			"panel.title": "Scheduled Tasks",
			"panel.enabledCount": "{count} enabled",
			"panel.empty": "No scheduled tasks yet. Click \"New Task\" to create one.",
			"panel.loading": "Loading…",
			"panel.readFailed": "Failed to read tasks: {message}",
			"panel.operationFailed": "Operation failed: {message}",
			"action.newTask": "New Task",
			"action.save": "Save",
			"action.cancel": "Cancel",
			"action.runNow": "Run Now",
			"action.toggleOn": "Enable",
			"action.toggleOff": "Disable",
			"action.edit": "Edit",
			"action.delete": "Delete",
			"action.confirmDelete": "Delete this task?",
			"status.enabled": "Enabled",
			"status.disabled": "Disabled",
			"status.noSchedule": "No schedule",
			"field.name": "Task Name",
			"field.namePlaceholder": "e.g. Daily database backup",
			"field.cron": "Cron expression (min hour dom month dow)",
			"field.cronPlaceholder": "e.g. 0 2 * * * (daily at 02:00)",
			"field.cronHint": "Supports * ? a a-b */n a-b/n a,b,c; ? only in day fields",
			"field.action": "Action",
			"actionKind.shell": "Run Shell Command",
			"actionKind.shellPlaceholder": "e.g. pg_dump mydb > /tmp/backup.sql",
			"actionKind.notify": "In-app Notification",
			"actionKind.notifyPlaceholder": "Notification text (shown in task logs)",
			"task.nextRun": "Next Run",
			"task.lastRun": "Last Run",
			"task.never": "Never",
			"task.logs": "Run Logs (last {count})",
			"task.noLogs": "No run logs yet",
			"task.result.ok": "OK",
			"task.result.fail": "Failed",
			"task.duration": "{ms}ms",
			"time.justNow": "just now"
		};
		//#endregion
		//#region lib/client/index.js
		/**
		* 定时任务插件浏览器入口（context-doctor 范式）：
		* - 注册 sidebar.footer.action 槽（id: schedule-tasks）→ 浮层面板
		* 数据通道：同源 fetch 调宿主 /api/schedule-tasks/*（见 api.ts），面板打开时轮询。
		*/
		/** 必需服务：槽系统与 locale 字典。 */
		const inject = ["slots", "locale"];
		/** 把业务信封解包；失败时保持原样（面板统一读 error.message）。 */
		function unwrap(answered) {
			return answered;
		}
		/**
		* 插件主体。
		* @param ctx - 浏览器根上下文。
		*/
		function apply(ctx) {
			ctx.effect(() => ctx.locale.register(NS, {
				zh,
				en
			}), "schedule-tasks: dictionaries");
			const tasks = createTasksStore({ list: async () => listTasks() }, (error) => {
				console.error("[schedule-tasks] 读取任务失败:", error);
			});
			ctx.slots.inject("sidebar.footer.action", () => ctx.slots.register({
				name: "sidebar.footer.action",
				id: "schedule-tasks",
				order: 110,
				locale: NS,
				inject: () => ({
					hooks: { tasks },
					onCreate: async (input) => {
						const result = unwrap(await createTask(input));
						tasks.refresh();
						return result;
					},
					onUpdate: async (id, patch) => {
						const result = unwrap(await updateTask(id, patch));
						tasks.refresh();
						return result;
					},
					onToggle: async (id, enabled) => {
						const result = unwrap(await toggleTask(id, enabled));
						tasks.refresh();
						return result;
					},
					onDelete: async (id) => {
						const result = unwrap(await deleteTask(id));
						tasks.refresh();
						return result;
					},
					onRunNow: async (id) => {
						const result = unwrap(await runTaskNow(id));
						tasks.refresh();
						return result;
					},
					onRefresh: () => {
						tasks.refresh();
					}
				})
			}, ScheduleTasksPanel));
			tasks.refresh();
			ctx.on("connection/reset", () => {
				tasks.reset();
				tasks.refresh();
			});
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});

//# sourceMappingURL=client.js.map