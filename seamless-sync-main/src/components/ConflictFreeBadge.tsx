import { motion } from "framer-motion";
import { useState } from "react";

const ConflictFreeBadge = () => {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <motion.div
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      className="fixed bottom-6 right-6 z-50"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      {showTooltip && (
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute bottom-full right-0 mb-2 bg-foreground text-primary-foreground text-xs px-3 py-2 rounded-xl w-56 shadow-lg"
        >
          Using CRDTs (Conflict-free Replicated Data Types), all edits merge automatically — no conflicts, ever.
        </motion.div>
      )}
      <div className="glass-card px-4 py-2.5 flex items-center gap-2 cursor-default shadow-lg">
        <span className="text-base">🛡</span>
        <span className="text-sm font-semibold text-foreground">Conflict-Free by Design</span>
      </div>
    </motion.div>
  );
};

export default ConflictFreeBadge;
