import { openDB, DBSchema, IDBPDatabase } from 'idb';

interface MergeFreeDB extends DBSchema {
    documents: {
        key: string;
        value: {
            id: string;
            title: string;
            content: string;
            updatedAt: string;
            createdAt: string;
            collaborators: string[];
            status: 'synced' | 'local' | 'syncing';
        };
    };
    versions: {
        key: string;
        value: {
            id: string;
            documentId: string;
            content: string;
            timestamp: string;
            snapshot: Uint8Array;
        };
    };
    syncQueue: {
        key: string;
        value: {
            id: string;
            documentId: string;
            operation: string;
            timestamp: string;
            synced: boolean;
        };
    };
}

const DB_NAME = 'mergefree-db';
const DB_VERSION = 1;

let dbInstance: IDBPDatabase<MergeFreeDB> | null = null;

export async function getDB(): Promise<IDBPDatabase<MergeFreeDB>> {
    if (dbInstance) return dbInstance;

    dbInstance = await openDB<MergeFreeDB>(DB_NAME, DB_VERSION, {
        upgrade(db) {
            // Create documents store
            if (!db.objectStoreNames.contains('documents')) {
                db.createObjectStore('documents', { keyPath: 'id' });
            }

            // Create versions store
            if (!db.objectStoreNames.contains('versions')) {
                const versionStore = db.createObjectStore('versions', { keyPath: 'id' });
                versionStore.createIndex('documentId', 'documentId');
            }

            // Create sync queue store
            if (!db.objectStoreNames.contains('syncQueue')) {
                const syncStore = db.createObjectStore('syncQueue', { keyPath: 'id' });
                syncStore.createIndex('documentId', 'documentId');
                syncStore.createIndex('synced', 'synced');
            }
        },
    });

    return dbInstance;
}

export async function saveDocument(doc: MergeFreeDB['documents']['value']) {
    const db = await getDB();
    await db.put('documents', doc);
}

export async function loadDocument(id: string) {
    const db = await getDB();
    return await db.get('documents', id);
}

export async function getAllDocuments() {
    const db = await getDB();
    return await db.getAll('documents');
}

export async function deleteDocument(id: string) {
    const db = await getDB();
    await db.delete('documents', id);
}

export async function saveVersion(version: MergeFreeDB['versions']['value']) {
    const db = await getDB();
    await db.put('versions', version);
}

export async function getVersions(documentId: string) {
    const db = await getDB();
    const index = db.transaction('versions').store.index('documentId');
    return await index.getAll(documentId);
}

export async function addToSyncQueue(item: MergeFreeDB['syncQueue']['value']) {
    const db = await getDB();
    await db.put('syncQueue', item);
}

export async function getPendingSyncItems() {
    const db = await getDB();
    const index = db.transaction('syncQueue').store.index('synced');
    return await index.getAll(false);
}

export async function markSynced(id: string) {
    const db = await getDB();
    const item = await db.get('syncQueue', id);
    if (item) {
        item.synced = true;
        await db.put('syncQueue', item);
    }
}

export async function clearSyncQueue() {
    const db = await getDB();
    await db.clear('syncQueue');
}

// Migration from localStorage
export async function migrateFromLocalStorage() {
    const STORAGE_KEY = 'syncsafe_documents';
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            const docs = JSON.parse(stored);
            const db = await getDB();

            for (const doc of docs) {
                await db.put('documents', doc);
            }

            // Clear localStorage after migration
            localStorage.removeItem(STORAGE_KEY);
            console.log('Successfully migrated documents from localStorage to IndexedDB');
        }
    } catch (error) {
        console.error('Migration failed:', error);
    }
}
