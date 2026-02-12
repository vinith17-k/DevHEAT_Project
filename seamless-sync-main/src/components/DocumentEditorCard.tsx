import { motion } from "framer-motion";
import { Type, Bold, Italic, Underline, AlignLeft, List } from "lucide-react";

const cursors = [
  { name: "Alice", color: "#4A90D9", top: "28%", left: "62%" },
  { name: "Bob", color: "#50B87A", top: "52%", left: "35%" },
];

const DocumentEditorCard = ({ isOffline }: { isOffline?: boolean }) => {
  return (
    <div className="glass-card-hover p-6 flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-foreground">Document Editor</h3>
        <div className="flex items-center gap-1">
          {[Type, Bold, Italic, Underline, AlignLeft, List].map((Icon, i) => (
            <button
              key={i}
              className="p-1.5 rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
            >
              <Icon className="h-4 w-4" />
            </button>
          ))}
        </div>
      </div>

      {/* Editor Area */}
      <div className="relative flex-1 bg-background/50 rounded-xl border border-border/50 p-5 min-h-[220px] font-sans text-sm leading-relaxed text-foreground/80">
        <p className="mb-3">
          The CRDT-based architecture ensures that all changes are{" "}
          <motion.span
            initial={{ backgroundColor: "transparent" }}
            animate={{ backgroundColor: "hsl(152 55% 50% / 0.12)" }}
            transition={{ duration: 1, delay: 1.5 }}
            className="px-0.5 rounded"
          >
            automatically merged
          </motion.span>{" "}
          without conflicts, regardless of network connectivity.
        </p>
        <p className="mb-3">
          Each user maintains a local copy of the document, and changes are
          synchronized when connectivity is restored. The operational
          transformation ensures{" "}
          <motion.span
            initial={{ backgroundColor: "transparent" }}
            animate={{ backgroundColor: "hsl(210 70% 58% / 0.12)" }}
            transition={{ duration: 1, delay: 2.5 }}
            className="px-0.5 rounded"
          >
            consistency across all peers
          </motion.span>.
        </p>
        <p className="text-muted-foreground">
          Start typing to see real-time collaboration in action...
        </p>

        {/* Remote cursors */}
        {cursors.map((cursor) => (
          <motion.div
            key={cursor.name}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="absolute pointer-events-none"
            style={{ top: cursor.top, left: cursor.left }}
          >
            <div className="relative">
              <svg width="12" height="16" viewBox="0 0 12 16" fill={cursor.color}>
                <path d="M0 0L12 9L5 9L3 16L0 0Z" />
              </svg>
              <span
                className="absolute -top-5 left-3 text-[10px] font-medium px-1.5 py-0.5 rounded text-primary-foreground whitespace-nowrap"
                style={{ backgroundColor: cursor.color }}
              >
                {cursor.name}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Offline banner */}
      {isOffline && (
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 px-4 py-2.5 rounded-xl bg-status-offline/10 border border-status-offline/20 text-sm text-status-offline flex items-center gap-2"
        >
          <span className="w-2 h-2 rounded-full status-offline" />
          You're offline — all edits are safely stored locally.
        </motion.div>
      )}
    </div>
  );
};

export default DocumentEditorCard;
