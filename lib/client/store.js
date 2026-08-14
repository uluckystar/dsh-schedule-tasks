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
export function createTasksStore(port, onError) {
    const listeners = new Set();
    let snapshot = { tasks: [], read: false };
    let inFlight;
    let generation = 0;
    const publish = (next) => {
        snapshot = next;
        for (const listener of [...listeners])
            listener();
    };
    return {
        getSnapshot: () => snapshot,
        subscribe: (fn) => {
            listeners.add(fn);
            return () => { listeners.delete(fn); };
        },
        refresh: () => {
            if (inFlight !== undefined)
                return;
            const issued = generation;
            inFlight = port.list().then((answered) => {
                if (issued !== generation)
                    return;
                if (!answered.ok) {
                    onError(answered.error);
                    publish({
                        tasks: snapshot.tasks,
                        read: snapshot.read,
                        error: `RPC ${answered.error.code}: ${answered.error.message}`,
                    });
                    return;
                }
                if (!answered.value.ok) {
                    onError(answered.value.error);
                    publish({
                        tasks: snapshot.tasks,
                        read: snapshot.read,
                        error: `${answered.value.error.code}: ${answered.value.error.message}`,
                    });
                    return;
                }
                publish({ tasks: answered.value.value, read: true });
            }, (error) => {
                if (issued !== generation)
                    return;
                onError(error);
                publish({
                    tasks: snapshot.tasks,
                    read: snapshot.read,
                    error: error instanceof Error ? error.message : String(error),
                });
            }).then(() => { if (issued === generation)
                inFlight = undefined; });
        },
        reset: () => {
            generation += 1;
            inFlight = undefined;
            publish({ tasks: [], read: false });
        },
    };
}
