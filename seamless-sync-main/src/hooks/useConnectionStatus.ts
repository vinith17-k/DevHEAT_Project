import { useState, useEffect, useCallback } from "react";
import { getPendingSyncItems } from "./useIndexedDB";

export type ConnectionStatus = "online" | "offline" | "syncing";

export function useConnectionStatus() {
  const [status, setStatus] = useState<ConnectionStatus>(
    navigator.onLine ? "online" : "offline"
  );
  const [lastSyncTime, setLastSyncTime] = useState<Date>(new Date());
  const [demoMode, setDemoMode] = useState(false);
  const [pendingChanges, setPendingChanges] = useState(0);

  // Check for pending changes
  useEffect(() => {
    const checkPending = async () => {
      const pending = await getPendingSyncItems();
      setPendingChanges(pending.length);
    };
    checkPending();
    const interval = setInterval(checkPending, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const goOnline = async () => {
      setStatus("syncing");

      // Process pending sync items
      const pending = await getPendingSyncItems();

      // Simulate sync delay based on pending items
      const syncDelay = Math.min(2500 + pending.length * 100, 5000);

      setTimeout(() => {
        setStatus("online");
        setLastSyncTime(new Date());
        setPendingChanges(0);
      }, syncDelay);
    };

    const goOffline = () => {
      setStatus("offline");
    };

    if (!demoMode) {
      window.addEventListener("online", goOnline);
      window.addEventListener("offline", goOffline);

      return () => {
        window.removeEventListener("online", goOnline);
        window.removeEventListener("offline", goOffline);
      };
    }
  }, [demoMode]);

  const triggerSync = useCallback(() => {
    if (status === "online") {
      setStatus("syncing");
      setTimeout(() => {
        setStatus("online");
        setLastSyncTime(new Date());
      }, 2000);
    }
  }, [status]);

  const toggleDemoMode = useCallback(() => {
    setDemoMode((prev) => !prev);
  }, []);

  const setDemoStatus = useCallback((newStatus: ConnectionStatus) => {
    if (demoMode) {
      setStatus(newStatus);
      if (newStatus === "online") {
        setLastSyncTime(new Date());
      }
    }
  }, [demoMode]);

  return {
    status,
    lastSyncTime,
    triggerSync,
    demoMode,
    toggleDemoMode,
    setDemoStatus,
    pendingChanges
  };
}

