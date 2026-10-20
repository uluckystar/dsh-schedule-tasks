/** 浏览器侧 API 前缀。 */
export const API_PREFIX = '/api/schedule-tasks';
/** 读请求体 JSON（限长 64KB）。 */
function readJson(req) {
    return new Promise((resolve, reject) => {
        const chunks = [];
        let size = 0;
        req.on('data', (chunk) => {
            size += chunk.length;
            if (size > 64 * 1024) {
                reject(new Error('请求体过大'));
                req.destroy();
                return;
            }
            chunks.push(chunk);
        });
        req.on('end', () => {
            try {
                const raw = chunks.length === 0 ? '{}' : Buffer.concat(chunks).toString('utf8');
                resolve(JSON.parse(raw));
            }
            catch (error) {
                reject(error);
            }
        });
        req.on('error', reject);
    });
}
/** 写 JSON 响应。 */
function json(res, status, body) {
    res.writeHead(status, { 'content-type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(body));
}
/** 统一应答：业务结果直接透传信封；异常转 400 失败信封。 */
function respond(res, promise) {
    promise
        .then((value) => json(res, 200, value))
        .catch((error) => json(res, 400, {
        ok: false,
        error: { code: 'internal', message: String(error instanceof Error ? error.message : error) },
    }));
}
/** 构造定时任务路由表。 */
export function makeScheduleRoutes(gateway) {
    return [
        {
            kind: 'exact',
            path: `${API_PREFIX}/list`,
            handler: (_req, res) => {
                void respond(res, gateway.list());
            },
        },
        {
            kind: 'exact',
            path: `${API_PREFIX}/create`,
            handler: (req, res) => {
                void readJson(req)
                    .then((input) => respond(res, gateway.create(input)))
                    .catch((error) => json(res, 400, {
                    ok: false, error: { code: 'bad-request', message: String(error instanceof Error ? error.message : error) },
                }));
            },
        },
        {
            kind: 'exact',
            path: `${API_PREFIX}/update`,
            handler: (req, res) => {
                void readJson(req)
                    .then((body) => respond(res, gateway.update(body.id, body.patch)))
                    .catch((error) => json(res, 400, {
                    ok: false, error: { code: 'bad-request', message: String(error instanceof Error ? error.message : error) },
                }));
            },
        },
        {
            kind: 'exact',
            path: `${API_PREFIX}/toggle`,
            handler: (req, res) => {
                void readJson(req)
                    .then((body) => respond(res, gateway.toggle(body.id, body.enabled)))
                    .catch((error) => json(res, 400, {
                    ok: false, error: { code: 'bad-request', message: String(error instanceof Error ? error.message : error) },
                }));
            },
        },
        {
            kind: 'exact',
            path: `${API_PREFIX}/delete`,
            handler: (req, res) => {
                void readJson(req)
                    .then((body) => respond(res, gateway.delete(body.id)))
                    .catch((error) => json(res, 400, {
                    ok: false, error: { code: 'bad-request', message: String(error instanceof Error ? error.message : error) },
                }));
            },
        },
        {
            kind: 'exact',
            path: `${API_PREFIX}/run-now`,
            handler: (req, res) => {
                void readJson(req)
                    .then((body) => respond(res, gateway.runNow(body.id)))
                    .catch((error) => json(res, 400, {
                    ok: false, error: { code: 'bad-request', message: String(error instanceof Error ? error.message : error) },
                }));
            },
        },
    ];
}
