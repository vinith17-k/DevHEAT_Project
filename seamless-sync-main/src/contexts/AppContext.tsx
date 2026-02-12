import { createContext, useContext, ReactNode } from "react";
import { useConnectionStatus, ConnectionStatus } from "@/hooks/useConnectionStatus";
import { useDocumentStore, Document } from "@/hooks/useDocumentStore";
import { useSyncEvents, SyncEvent } from "@/hooks/useSyncEvents";

interface AppContextType {
  status: ConnectionStatus;
  lastSyncTime: Date;
  triggerSync: () => void;
  documents: Document[];
  updateDocument: (id: string, updates: Partial<Document>) => void;
  createDocument: (title: string) => Promise<Document>;
  getDocument: (id: string) => Document | undefined;
  events: SyncEvent[];
  addEvent: (event: Omit<SyncEvent, "id" | "time">) => void;
  clearEvents: () => void;
  demoMode: boolean;
  toggleDemoMode: () => void;
  setDemoStatus: (status: ConnectionStatus) => void;
  pendingChanges: number;
  isLoading: boolean;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const connection = useConnectionStatus();
  const store = useDocumentStore();
  const sync = useSyncEvents();

  return (
    <AppContext.Provider value={{ ...connection, ...store, ...sync }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
