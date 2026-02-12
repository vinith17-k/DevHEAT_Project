import { useState, useEffect, useCallback } from "react";
import {
  getAllDocuments,
  saveDocument,
  loadDocument,
  migrateFromLocalStorage
} from "./useIndexedDB";

export interface Document {
  id: string;
  title: string;
  content: string;
  updatedAt: string;
  createdAt: string;
  collaborators: string[];
  status: "synced" | "local" | "syncing";
}

const defaultDocuments: Document[] = [
  {
    id: "1",
    title: "Q1 Strategy Document",
    content: "The CRDT-based architecture ensures that all changes are automatically merged without conflicts, regardless of network connectivity.\n\nEach user maintains a local copy of the document, and changes are synchronized when connectivity is restored. The operational transformation ensures consistency across all peers.\n\nStart typing to see real-time collaboration in action...",
    updatedAt: new Date().toISOString(),
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    collaborators: ["Alice", "Bob", "Diana"],
    status: "synced",
  },
  {
    id: "2",
    title: "Product Roadmap 2025",
    content: "Our product roadmap focuses on three key areas:\n\n1. Local-first architecture improvements\n2. Enhanced real-time collaboration\n3. Mobile offline support\n\nEach milestone has been carefully planned to ensure seamless delivery.",
    updatedAt: new Date(Date.now() - 3600000).toISOString(),
    createdAt: new Date(Date.now() - 86400000 * 7).toISOString(),
    collaborators: ["Alice", "Charlie"],
    status: "synced",
  },
  {
    id: "3",
    title: "Design System Guidelines",
    content: "This document outlines our design system principles:\n\n- Calm, reassuring visual language\n- Soft shadows and rounded corners\n- Status colors: Green (safe), Amber (offline), Blue (syncing)\n- Glass-morphism card treatments",
    updatedAt: new Date(Date.now() - 7200000).toISOString(),
    createdAt: new Date(Date.now() - 86400000 * 14).toISOString(),
    collaborators: ["Bob", "Diana"],
    status: "synced",
  },
  {
    id: "4",
    title: "Sprint Retrospective Notes",
    content: "Key takeaways from this sprint:\n\n- Offline editing flow is working well\n- Need to improve sync conflict resolution UX\n- Users love the reassuring microcopy",
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    collaborators: ["Alice", "Bob", "Charlie", "Diana"],
    status: "local",
  },
];

async function initializeDocuments() {
  // Migrate from localStorage if needed
  await migrateFromLocalStorage();

  // Load documents from IndexedDB
  const docs = await getAllDocuments();

  // If no documents exist, initialize with defaults
  if (docs.length === 0) {
    for (const doc of defaultDocuments) {
      await saveDocument(doc);
    }
    return defaultDocuments;
  }

  return docs;
}

export function useDocumentStore() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    initializeDocuments().then((docs) => {
      setDocuments(docs);
      setIsLoading(false);
    });
  }, []);

  const updateDocument = useCallback(async (id: string, updates: Partial<Document>) => {
    const doc = await loadDocument(id);
    if (doc) {
      const updated = { ...doc, ...updates, updatedAt: new Date().toISOString() };
      await saveDocument(updated);
      setDocuments((prev) =>
        prev.map((d) => (d.id === id ? updated : d))
      );
    }
  }, []);

  const createDocument = useCallback(async (title: string) => {
    const newDoc: Document = {
      id: Date.now().toString(),
      title,
      content: "",
      updatedAt: new Date().toISOString(),
      createdAt: new Date().toISOString(),
      collaborators: [],
      status: "local",
    };
    await saveDocument(newDoc);
    setDocuments((prev) => [newDoc, ...prev]);
    return newDoc;
  }, []);

  const getDocument = useCallback(
    (id: string) => documents.find((d) => d.id === id),
    [documents]
  );

  return { documents, updateDocument, createDocument, getDocument, isLoading };
}
