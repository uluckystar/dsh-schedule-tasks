/** 宿主 API 前缀（与宿主 routes.ts 一致）。 */
export const API_PREFIX = '/api/schedule-tasks';
/** 请求 JSON 并统一解信封。 */
async function request(path, body) {
    try {
        const response = await fetch(`${API_PREFIX}${path}`, {
            method: body === undefined ? 'GET' : 'POST',
            headers: body === undefined ? undefined : { 'content-type': 'application/json' },
            body: body === undefined ? undefined : JSON.stringify(body),
        });
        if (!response.ok) {
            return { ok: false, error: { code: 'http', message: `HTTP ${response.status}` } };
        }
        const data = (await response.json());
        if (typeof data !== 'object' || data === null || !('ok' in data)) {
            return { ok: false, error: { code: 'bad-response', message: '宿主返回格式异常' } };
        }
        return data;
    }
    catch (error) {
        return {
            ok: false,
            error: { code: 'offline', message: `请求失败: ${error instanceof Error ? error.message : String(error)}` },
        };
    }
}
/** 任务列表。 */
export function listTasks() {
    return request('/list');
}
/** 新建任务。 */
export function createTask(input) {
    return request('/create', input);
}
/** 编辑任务。 */
export function updateTask(id, patch) {
    return request('/update', { id, patch });
}
/** 启停任务。 */
export function toggleTask(id, enabled) {
    return request('/toggle', { id, enabled });
}
/** 删除任务。 */
export function deleteTask(id) {
    return request('/delete', { id });
}
/** 手动触发任务。 */
export function runTaskNow(id) {
    return request('/run-now', { id });
}
