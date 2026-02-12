import { motion } from "framer-motion";

const SyncMapCard = () => {
  return (
    <div className="glass-card-hover p-6">
      <h3 className="font-semibold text-foreground mb-5">Sync Architecture</h3>

      <div className="flex items-center justify-between px-4">
        {/* Local Node */}
        <div className="flex flex-col items-center gap-2">
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-14 h-14 rounded-2xl bg-status-syncing/15 border border-status-syncing/30 flex items-center justify-center"
          >
            <span className="text-lg">💻</span>
          </motion.div>
          <span className="text-xs font-medium text-muted-foreground">Local</span>
        </div>

        {/* Data pulse line 1 */}
        <div className="flex-1 relative h-1 mx-3">
          <div className="absolute inset-0 bg-border rounded-full" />
          <motion.div
            animate={{ left: ["0%", "100%"], opacity: [0, 1, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 -translate-y-1/2 w-4 h-1 rounded-full status-syncing"
          />
        </div>

        {/* Server Node */}
        <div className="flex flex-col items-center gap-2">
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            className="w-14 h-14 rounded-2xl bg-status-online/15 border border-status-online/30 flex items-center justify-center"
          >
            <span className="text-lg">☁️</span>
          </motion.div>
          <span className="text-xs font-medium text-muted-foreground">Server</span>
        </div>

        {/* Data pulse line 2 */}
        <div className="flex-1 relative h-1 mx-3">
          <div className="absolute inset-0 bg-border rounded-full" />
          <motion.div
            animate={{ left: ["0%", "100%"], opacity: [0, 1, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.75 }}
            className="absolute top-1/2 -translate-y-1/2 w-4 h-1 rounded-full status-online"
          />
        </div>

        {/* Peer Node */}
        <div className="flex flex-col items-center gap-2">
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
            className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center"
          >
            <span className="text-lg">👥</span>
          </motion.div>
          <span className="text-xs font-medium text-muted-foreground">Peers</span>
        </div>
      </div>
    </div>
  );
};

export default SyncMapCard;
