import { useEffect, useRef, useCallback } from 'react';
import * as Y from 'yjs';
import { IndexeddbPersistence } from 'y-indexeddb';

export interface CRDTDocument {
  ydoc: Y.Doc;
  persistence: IndexeddbPersistence;
  getText: () => Y.Text;
  destroy: () => void;
}

export function useCRDT(documentId: string) {
  const ydocRef = useRef<Y.Doc | null>(null);
  const persistenceRef = useRef<IndexeddbPersistence | null>(null);

  useEffect(() => {
    // Create Y.Doc instance
    const ydoc = new Y.Doc();
    ydocRef.current = ydoc;

    // Set up IndexedDB persistence
    const persistence = new IndexeddbPersistence(documentId, ydoc);
    persistenceRef.current = persistence;

    return () => {
      // Cleanup
      persistence.destroy();
      ydoc.destroy();
    };
  }, [documentId]);

  const getText = useCallback(() => {
    if (!ydocRef.current) throw new Error('Y.Doc not initialized');
    return ydocRef.current.getText('content');
  }, []);

  const getDoc = useCallback(() => {
    if (!ydocRef.current) throw new Error('Y.Doc not initialized');
    return ydocRef.current;
  }, []);

  const destroy = useCallback(() => {
    persistenceRef.current?.destroy();
    ydocRef.current?.destroy();
  }, []);

  return {
    ydoc: ydocRef.current,
    persistence: persistenceRef.current,
    getText,
    getDoc,
    destroy,
  };
}
