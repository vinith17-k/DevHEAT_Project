import { motion, AnimatePresence } from "framer-motion";
import { Wifi, WifiOff, RefreshCw } from "lucide-react";

type ConnectionStatus = "online" | "offline" | "syncing";

interface StatusPillProps {
  status: ConnectionStatus;
}

const config: Record<ConnectionStatus, { label: string; icon: typeof Wifi; className: string }> = {
  online: { label: "Online", icon: Wifi, className: "bg-status-online/15 text-status-online border-status-online/30" },
  offline: { label: "Offline", icon: WifiOff, className: "bg-status-offline/15 text-status-offline border-status-offline/30" },
  syncing: { label: "Syncing", icon: RefreshCw, className: "bg-status-syncing/15 text-status-syncing border-status-syncing/30" },
};

const StatusPill = ({ status }: StatusPillProps) => {
  const { label, icon: Icon, className } = config[status];

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={status}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.3 }}
        className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-sm font-medium ${className}`}
      >
        <motion.span
          className="relative flex h-2 w-2"
        >
          {status === "syncing" && (
            <span className="absolute inset-0 rounded-full animate-ripple bg-status-syncing/40" />
          )}
          {status === "online" && (
            <span className="absolute inset-0 rounded-full animate-pulse-soft bg-status-online" />
          )}
          <span className={`relative inline-flex rounded-full h-2 w-2 ${
            status === "online" ? "status-online" :
            status === "offline" ? "status-offline" :
            "status-syncing"
          }`} />
        </motion.span>
        <Icon className={`h-3.5 w-3.5 ${status === "syncing" ? "animate-spin-slow" : ""}`} />
        <span>{label}</span>
      </motion.div>
    </AnimatePresence>
  );
};

export default StatusPill;
