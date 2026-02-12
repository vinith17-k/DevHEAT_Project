import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FileText, Plus, Search, Check, Cloud, HardDrive } from "lucide-react";
import { useApp } from "@/contexts/AppContext";
import AppSidebar from "@/components/AppSidebar";
import HeaderBar from "@/components/HeaderBar";
import ConflictFreeBadge from "@/components/ConflictFreeBadge";
import DemoControls from "@/components/DemoControls";
import { formatDistanceToNow } from "date-fns";

const Documents = () => {
  const { status, documents, createDocument } = useApp();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const filtered = documents.filter((d) =>
    d.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleCreate = async () => {
    const doc = await createDocument("Untitled Document");
    navigate(`/editor/${doc.id}`);
  };

  return (
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar />
      <main className="flex-1 px-6 lg:px-10 pb-10 overflow-y-auto">
        <HeaderBar status={status} documentName="Documents" />

        <div className="flex items-center justify-between mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search documents..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-card border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 transition-all"
            />
          </div>
          <button
            onClick={handleCreate}
            className="ml-4 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
          >
            <Plus className="h-4 w-4" />
            New Document
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((doc, i) => (
            <motion.button
              key={doc.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => navigate(`/editor/${doc.id}`)}
              className="glass-card-hover p-5 text-left flex flex-col gap-3"
            >
              <div className="flex items-start justify-between">
                <FileText className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                <div className="flex items-center gap-1.5">
                  {doc.status === "synced" ? (
                    <span className="flex items-center gap-1 text-xs text-status-online"><Check className="h-3 w-3" /> Synced</span>
                  ) : doc.status === "local" ? (
                    <span className="flex items-center gap-1 text-xs text-status-offline"><HardDrive className="h-3 w-3" /> Local</span>
                  ) : (
                    <span className="flex items-center gap-1 text-xs text-status-syncing"><Cloud className="h-3 w-3" /> Syncing</span>
                  )}
                </div>
              </div>
              <h3 className="font-semibold text-foreground text-base">{doc.title}</h3>
              <p className="text-sm text-muted-foreground line-clamp-2">{doc.content || "Empty document"}</p>
              <div className="flex items-center justify-between mt-auto pt-2">
                <div className="flex -space-x-2">
                  {doc.collaborators.slice(0, 3).map((c) => (
                    <div key={c} className="w-6 h-6 rounded-full bg-accent flex items-center justify-center text-[10px] font-semibold text-accent-foreground ring-2 ring-card">
                      {c[0]}
                    </div>
                  ))}
                </div>
                <span className="text-xs text-muted-foreground">
                  {formatDistanceToNow(new Date(doc.updatedAt), { addSuffix: true })}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </main>
      <ConflictFreeBadge />
      <DemoControls />
    </div>
  );
};

export default Documents;
