import { useState } from "react";
import { motion } from "framer-motion";
import { Moon, Sun, Wifi, HardDrive, Shield, Bell } from "lucide-react";
import AppSidebar from "@/components/AppSidebar";
import HeaderBar from "@/components/HeaderBar";
import ConflictFreeBadge from "@/components/ConflictFreeBadge";
import { useApp } from "@/contexts/AppContext";

const Settings = () => {
  const { status } = useApp();
  const [darkMode, setDarkMode] = useState(document.documentElement.classList.contains("dark"));
  const [autoSync, setAutoSync] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [offlineStorage, setOfflineStorage] = useState(true);

  const toggleDark = () => {
    document.documentElement.classList.toggle("dark");
    setDarkMode(!darkMode);
  };

  const Toggle = ({ checked, onChange }: { checked: boolean; onChange: () => void }) => (
    <button
      onClick={onChange}
      className={`relative w-11 h-6 rounded-full transition-colors ${
        checked ? "bg-status-online" : "bg-accent"
      }`}
    >
      <motion.div
        animate={{ x: checked ? 20 : 2 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className="absolute top-1 w-4 h-4 rounded-full bg-card shadow-sm"
      />
    </button>
  );

  return (
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar />
      <main className="flex-1 px-6 lg:px-10 pb-10 overflow-y-auto">
        <HeaderBar status={status} documentName="Settings" />

        <div className="max-w-2xl space-y-5">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6">
            <h3 className="font-semibold text-foreground mb-5 flex items-center gap-2">
              {darkMode ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />} Appearance
            </h3>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">Dark Mode</p>
                <p className="text-xs text-muted-foreground">Switch to a warm dark theme</p>
              </div>
              <Toggle checked={darkMode} onChange={toggleDark} />
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="glass-card p-6">
            <h3 className="font-semibold text-foreground mb-5 flex items-center gap-2">
              <Wifi className="h-4 w-4" /> Sync Preferences
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">Auto-sync</p>
                  <p className="text-xs text-muted-foreground">Sync changes automatically when online</p>
                </div>
                <Toggle checked={autoSync} onChange={() => setAutoSync(!autoSync)} />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">Offline Storage</p>
                  <p className="text-xs text-muted-foreground">Keep documents available offline</p>
                </div>
                <Toggle checked={offlineStorage} onChange={() => setOfflineStorage(!offlineStorage)} />
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-6">
            <h3 className="font-semibold text-foreground mb-5 flex items-center gap-2">
              <Bell className="h-4 w-4" /> Notifications
            </h3>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">Sync Notifications</p>
                <p className="text-xs text-muted-foreground">Get notified when changes are merged</p>
              </div>
              <Toggle checked={notifications} onChange={() => setNotifications(!notifications)} />
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="glass-card p-6">
            <h3 className="font-semibold text-foreground mb-5 flex items-center gap-2">
              <Shield className="h-4 w-4" /> About
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Version</span><span className="font-medium text-foreground">1.0.0</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Architecture</span><span className="font-medium text-foreground">Local-first CRDT</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Conflicts detected</span><span className="font-medium text-status-online">0 — ever</span></div>
            </div>
          </motion.div>
        </div>
      </main>
      <ConflictFreeBadge />
    </div>
  );
};

export default Settings;
