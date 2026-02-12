import { motion } from "framer-motion";

const collaborators = [
  { name: "Alice", color: "bg-status-syncing", online: true, initials: "A" },
  { name: "Bob", color: "bg-status-online", online: true, initials: "B" },
  { name: "Charlie", color: "bg-status-offline", online: false, initials: "C" },
  { name: "Diana", color: "bg-primary", online: true, initials: "D" },
];

const CollaborationCard = () => {
  return (
    <div className="glass-card-hover p-6">
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-semibold text-foreground">Collaborators</h3>
        <span className="text-xs text-muted-foreground">Last sync: 2 min ago</span>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex -space-x-3">
          {collaborators.map((user, i) => (
            <motion.div
              key={user.name}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="relative group"
            >
              <div
                className={`w-10 h-10 rounded-full ${user.color} flex items-center justify-center text-primary-foreground text-sm font-semibold ring-2 ring-card ${
                  user.online ? "animate-pulse-soft" : ""
                }`}
              >
                {user.initials}
              </div>
              {/* Online indicator dot */}
              <span
                className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-card ${
                  user.online ? "status-online" : "status-offline"
                }`}
              />
              {/* Tooltip */}
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-foreground text-primary-foreground text-xs px-2 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                {user.name} {!user.online && "(offline)"}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="ml-2 text-sm text-muted-foreground">
          <span className="text-foreground font-medium">3</span> online · <span className="text-foreground font-medium">1</span> offline
        </div>
      </div>
    </div>
  );
};

export default CollaborationCard;
