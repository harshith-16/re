/**
 * 1. ASYNC LOGIC: Task Queue with AbortController
 */
const fetchTasks = async (signal) => {
    return new Promise((resolve, reject) => {
        const timeout = setTimeout(() => {
            resolve([{ id: 1, title: "Learn Git Workflow", status: "pending" }]);
        }, 1000);

        signal.addEventListener('abort', () => {
            clearTimeout(timeout);
            reject(new Error("Operation cancelled by user"));
        });
    });
};

/**
 * 2. PERSISTENCE: Secure LocalStorage with Validation
 */
const saveToSecureStorage = (key, data) => {
    try {
        const payload = JSON.stringify({
            timestamp: Date.now(),
            data: data
        });
        localStorage.setItem(key, payload);
    } catch (e) {
        console.error("Storage failed:", e);
    }
};

/**
 * 3. EVENT LOOP: Microtask vs Macrotask Demo
 */
const runEventLoopDemo = () => {
    console.log("Start (Sync)");
    setTimeout(() => console.log("Timeout (Macrotask)"), 0);
    Promise.resolve().then(() => console.log("Promise (Microtask)"));
    queueMicrotask(() => console.log("QueueMicrotask (Microtask)"));
    console.log("End (Sync)");
};