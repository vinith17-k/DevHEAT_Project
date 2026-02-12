import { useState, useCallback, useEffect } from 'react';
import * as Y from 'yjs';
import { saveVersion, getVersions } from './useIndexedDB';

export interface DocumentVersion {
    id: string;
    documentId: string;
    content: string;
    timestamp: string;
    snapshot: Uint8Array;
}

const VERSION_INTERVAL = 60000; // Create snapshot every 60 seconds of activity

export function useVersionHistory(documentId: string, ydoc: Y.Doc | null) {
    const [versions, setVersions] = useState<DocumentVersion[]>([]);
    const [lastSnapshotTime, setLastSnapshotTime] = useState(Date.now());

    // Load versions on mount
    useEffect(() => {
        if (documentId) {
            loadVersions();
        }
    }, [documentId]);

    const loadVersions = useCallback(async () => {
        const versionList = await getVersions(documentId);
        setVersions(versionList);
    }, [documentId]);

    const createSnapshot = useCallback(async () => {
        if (!ydoc) return;

        const now = Date.now();

        // Only create snapshot if enough time has passed
        if (now - lastSnapshotTime < VERSION_INTERVAL) {
            return;
        }

        const ytext = ydoc.getText('content');
        const content = ytext.toString();
        const snapshot = Y.encodeStateAsUpdate(ydoc);

        const version: DocumentVersion = {
            id: `${documentId}-${now}`,
            documentId,
            content,
            timestamp: new Date().toISOString(),
            snapshot,
        };

        await saveVersion(version);
        setVersions((prev) => [version, ...prev]);
        setLastSnapshotTime(now);
    }, [ydoc, documentId, lastSnapshotTime]);

    const restoreVersion = useCallback(async (versionId: string) => {
        if (!ydoc) return;

        const version = versions.find((v) => v.id === versionId);
        if (!version) return;

        // Apply the snapshot to the document
        Y.applyUpdate(ydoc, version.snapshot);
    }, [ydoc, versions]);

    const compareVersions = useCallback((version1: DocumentVersion, version2: DocumentVersion) => {
        // Simple diff - in production you'd use a proper diff library
        return {
            added: version2.content.length - version1.content.length,
            version1Content: version1.content,
            version2Content: version2.content,
        };
    }, []);

    return {
        versions,
        createSnapshot,
        restoreVersion,
        compareVersions,
        loadVersions,
    };
}
