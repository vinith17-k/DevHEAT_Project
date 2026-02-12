import { motion } from "framer-motion";
import { HardDrive, Check } from "lucide-react";

const OfflineActivityCard = () => {
  const progress = 100;

  return (
    <div className="glass-card-hover p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-foreground">Offline Activity</h3>
        <HardDrive className="h-4 w-4 text-muted-foreground" />
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-muted-foreground">Local storage</span>
            <span className="font-medium text-foreground">12 KB used</span>
          </div>
          <div className="h-2 bg-accent rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "8%" }}
              transition={{ duration: 1, delay: 0.5 }}
              className="h-full rounded-full status-syncing"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-muted-foreground">Sync progress</span>
            <span className="font-medium text-status-online">{progress}%</span>
          </div>
          <div className="h-2 bg-accent rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1.5, delay: 0.8 }}
              className="h-full rounded-full status-online"
            />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2 }}
          className="flex items-center gap-2 text-sm text-status-online mt-2"
        >
          <Check className="h-4 w-4" />
          <span>All changes synced successfully</span>
        </motion.div>
      </div>
    </div>
  );
};

export default OfflineActivityCard;
