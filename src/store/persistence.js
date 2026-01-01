const SCHEMA_VERSION = "1.1";

export const storageManager = {
    save(key, data) {
        const payload = {
            version: SCHEMA_VERSION,
            timestamp: Date.now(),
            data: data
        };
        try {
            localStorage.setItem(key, JSON.stringify(payload));
        } catch (e) {
            console.error("Storage Full or Corrupted", e);
        }
    },

    load(key) {
        const raw = localStorage.getItem(key);
        if (!raw) return null;
        
        const parsed = JSON.parse(raw);
        // Migration Logic
        if (parsed.version !== SCHEMA_VERSION) {
            return this.migrate(parsed);
        }
        return parsed.data;
    },

    migrate(oldData) {
        console.log("Migrating data to version", SCHEMA_VERSION);
        // Transform old schema to new schema here
        return oldData.data; 
    }
};

// Cross-tab Sync
window.addEventListener('storage', (event) => {
    if (event.key === 'tasks') {
        console.log('Tasks updated in another tab. Refreshing UI...');
        // Trigger UI Update Function
    }
});