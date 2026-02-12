import { useState, useCallback, useEffect } from "react";

export interface SyncEvent {
  id: string;
  type: "edit" | "sync" | "merge" | "conflict-free";
  user: string;
  text: string;
  time: Date;
}

const STORAGE_KEY = "mergefree_sync_events";
const MAX_EVENTS = 100;

function loadEvents(): SyncEvent[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return parsed.map((e: any) => ({ ...e, time: new Date(e.time) }));
    }
  } catch { }

  return [
    { id: "1", type: "edit", user: "Alice", text: "Alice edited while offline", time: new Date(Date.now() - 180000) },
    { id: "2", type: "sync", user: "system", text: "Changes synced to cloud", time: new Date(Date.now() - 120000) },
    { id: "3", type: "merge", user: "system", text: "All collaborators in sync", time: new Date(Date.now() - 60000) },
    { id: "4", type: "conflict-free", user: "system", text: "No conflicts detected", time: new Date(Date.now() - 5000) },
  ];
}

function saveEvents(events: SyncEvent[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
  } catch (error) {
    console.error('Failed to save events:', error);
  }
}

export function useSyncEvents() {
  const [events, setEvents] = useState<SyncEvent[]>(loadEvents);

  useEffect(() => {
    saveEvents(events);
  }, [events]);

  const addEvent = useCallback((event: Omit<SyncEvent, "id" | "time">) => {
    setEvents((prev) => {
      const newEvents = [
        { ...event, id: Date.now().toString(), time: new Date() },
        ...prev,
      ].slice(0, MAX_EVENTS);
      return newEvents;
    });
  }, []);

  const clearEvents = useCallback(() => {
    setEvents([]);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return { events, addEvent, clearEvents };
}
