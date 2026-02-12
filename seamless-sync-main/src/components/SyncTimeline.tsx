import { motion } from "framer-motion";
import { Check, Cloud, Edit3, Users } from "lucide-react";

const events = [
  { icon: Edit3, text: "Alice edited while offline", time: "3 min ago", color: "bg-status-syncing" },
  { icon: Cloud, text: "Changes synced to cloud", time: "2 min ago", color: "bg-status-online" },
  { icon: Users, text: "All collaborators in sync", time: "1 min ago", color: "bg-status-online" },
  { icon: Check, text: "No conflicts detected", time: "Just now", color: "bg-status-online" },
];

const SyncTimeline = () => {
  return (
    <div className="glass-card-hover p-6">
      <h3 className="font-semibold text-foreground mb-5">Sync Activity</h3>

      <div className="space-y-0">
        {events.map((event, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.2, duration: 0.4 }}
            className="flex items-start gap-3 relative"
          >
            {/* Line */}
            {i < events.length - 1 && (
              <div className="absolute left-[15px] top-[30px] w-px h-[calc(100%-6px)] bg-border" />
            )}
            {/* Node */}
            <div className={`w-[30px] h-[30px] rounded-full ${event.color} flex items-center justify-center flex-shrink-0 z-10`}>
              <event.icon className="h-3.5 w-3.5 text-primary-foreground" />
            </div>
            {/* Content */}
            <div className="pb-5">
              <p className="text-sm font-medium text-foreground">{event.text}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{event.time}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default SyncTimeline;
