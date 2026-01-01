/**
 * Custom Promise Wrapper with Retry Logic
 */
export const fetchWithRetry = async (fn, retries = 3, delay = 1000) => {
    try {
        return await fn();
    } catch (err) {
        if (retries <= 0) throw err;
        await new Promise(resolve => setTimeout(resolve, delay));
        return fetchWithRetry(fn, retries - 1, delay * 2);
    }
};

/**
 * Parallel Data Loading using Promise.all()
 */
export const loadDashboardData = async (userId) => {
    const controller = new AbortController();
    
    try {
        const [tasks, user, notes] = await Promise.all([
            fetchTasks(userId, controller.signal),
            fetchUserProfile(userId, controller.signal),
            fetchNotifications(userId, controller.signal)
        ]);
        return { tasks, user, notes };
    } catch (error) {
        console.error("Dashboard load failed", error);
    }
};

/**
 * Event Loop Demo: Microtasks vs Macrotasks
 */
export const demoEventLoop = () => {
    console.log("1: Sync Start");
    setTimeout(() => console.log("4: Macrotask (Timeout)"), 0);
    Promise.resolve().then(() => console.log("3: Microtask (Promise)"));
    queueMicrotask(() => console.log("3.5: Microtask (Queue)"));
    console.log("2: Sync End");
};