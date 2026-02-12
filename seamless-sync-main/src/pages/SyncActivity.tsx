import { motion } from "framer-motion";
import { Check, Cloud, Edit3, Users, Shield, RefreshCw } from "lucide-react";
import AppSidebar from "@/components/AppSidebar";
import HeaderBar from "@/components/HeaderBar";
import ConflictFreeBadge from "@/components/ConflictFreeBadge";
import DemoControls from "@/components/DemoControls";
import SyncMapCard from "@/components/SyncMapCard";
import { useApp } from "@/contexts/AppContext";
import { formatDistanceToNow } from "date-fns";

const iconMap = {
  edit: Edit3,
  sync: Cloud,
  merge: Users,
  "conflict-free": Check,
};

const colorMap = {
  edit: "bg-status-syncing",
  sync: "bg-status-online",
  merge: "bg-status-online",
  "conflict-free": "bg-status-online",
};

const SyncActivity = () => {
  const { status, events, lastSyncTime, triggerSync } = useApp();

  return (
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar />
      <main className="flex-1 px-6 lg:px-10 pb-10 overflow-y-auto">
        <HeaderBar status={status} documentName="Sync Activity" />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Timeline */}
          <div className="lg:col-span-2 glass-card p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-foreground text-lg">Activity Timeline</h3>
              <button
                onClick={triggerSync}
                disabled={status !== "online"}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm font-medium bg-accent text-accent-foreground hover:bg-accent/80 transition-colors disabled:opacity-50"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${status === "syncing" ? "animate-spin" : ""}`} />
                Sync Now
              </button>
            </div>

            <div className="space-y-0">
              {events.map((event, i) => {
                const Icon = iconMap[event.type] || Check;
                const color = colorMap[event.type] || "bg-status-online";
                return (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08, duration: 0.3 }}
                    className="flex items-start gap-3 relative"
                  >
                    {i < events.length - 1 && (
                      <div className="absolute left-[15px] top-[30px] w-px h-[calc(100%-6px)] bg-border" />
                    )}
                    <div className={`w-[30px] h-[30px] rounded-full ${color} flex items-center justify-center flex-shrink-0 z-10`}>
                      <Icon className="h-3.5 w-3.5 text-primary-foreground" />
                    </div>
                    <div className="pb-5">
                      <p className="text-sm font-medium text-foreground">{event.text}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {formatDistanceToNow(event.time, { addSuffix: true })}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Side cards */}
          <div className="space-y-5">
            <div className="glass-card p-6">
              <h3 className="font-semibold text-foreground mb-3">Sync Status</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Last sync</span>
                  <span className="font-medium text-foreground">
                    {formatDistanceToNow(lastSyncTime, { addSuffix: true })}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Events today</span>
                  <span className="font-medium text-foreground">{events.length}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Conflicts</span>
                  <span className="font-medium text-status-online flex items-center gap-1">
                    <Shield className="h-3 w-3" /> 0 — always
                  </span>
                </div>
              </div>
            </div>
            <SyncMapCard />
          </div>
        </div>
      </main>
      <ConflictFreeBadge />
      <DemoControls />
    </div>
  );
};

export default SyncActivity;
