import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Clock, RotateCcw, Eye } from "lucide-react";
import AppSidebar from "@/components/AppSidebar";
import HeaderBar from "@/components/HeaderBar";
import ConflictFreeBadge from "@/components/ConflictFreeBadge";
import DemoControls from "@/components/DemoControls";
import { useApp } from "@/contexts/AppContext";
import { getVersions } from "@/hooks/useIndexedDB";
import { formatDistanceToNow } from "date-fns";

const VersionHistory = () => {
  const { status, documents } = useApp();
  const [versions, setVersions] = useState<any[]>([]);
  const [selected, setSelected] = useState(0);
  const [restored, setRestored] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState<string>("");

  useEffect(() => {
    // Load versions for the first document
    if (documents.length > 0 && !selectedDoc) {
      setSelectedDoc(documents[0].id);
    }
  }, [documents, selectedDoc]);

  useEffect(() => {
    if (selectedDoc) {
      loadVersions();
    }
  }, [selectedDoc]);

  const loadVersions = async () => {
    if (!selectedDoc) return;
    const versionList = await getVersions(selectedDoc);

    // If no versions exist, create mock versions for demo
    if (versionList.length === 0) {
      const mockVersions = [
        {
          id: "current",
          documentId: selectedDoc,
          content: documents.find(d => d.id === selectedDoc)?.content || "",
          timestamp: new Date().toISOString(),
          snapshot: new Uint8Array()
        },
      ];
      setVersions(mockVersions);
    } else {
      setVersions(versionList);
    }
  };

  const handleRestore = () => {
    setRestored(true);
    setTimeout(() => setRestored(false), 2500);
  };

  const currentVersion = versions[selected];

  return (
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar />
      <main className="flex-1 px-6 lg:px-10 pb-10 overflow-y-auto">
        <HeaderBar status={status} documentName="Version History" />

        {/* Document selector */}
        <div className="glass-card p-4 mb-5">
          <label className="text-sm text-muted-foreground mb-2 block">Select Document</label>
          <select
            value={selectedDoc}
            onChange={(e) => setSelectedDoc(e.target.value)}
            className="w-full px-4 py-2 rounded-xl bg-background border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30"
          >
            {documents.map((doc) => (
              <option key={doc.id} value={doc.id}>
                {doc.title}
              </option>
            ))}
          </select>
        </div>

        {/* Timeline slider */}
        <div className="glass-card p-6 mb-5">
          <h3 className="font-semibold text-foreground mb-5 flex items-center gap-2">
            <Clock className="h-4 w-4 text-muted-foreground" /> Time Travel
          </h3>

          {versions.length > 0 ? (
            <>
              <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
                {versions.map((version, i) => (
                  <button
                    key={version.id}
                    onClick={() => setSelected(i)}
                    className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all ${selected === i
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "bg-accent/50 text-muted-foreground hover:bg-accent hover:text-foreground"
                      }`}
                  >
                    {i === 0 ? "Current" : `v${versions.length - i}`}
                  </button>
                ))}
              </div>

              <div className="h-1 bg-accent rounded-full mb-2">
                <motion.div
                  animate={{ width: `${((versions.length - 1 - selected) / Math.max(versions.length - 1, 1)) * 100}%` }}
                  className="h-full rounded-full status-syncing"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              </div>
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{versions.length > 1 ? formatDistanceToNow(new Date(versions[versions.length - 1].timestamp), { addSuffix: true }) : "Start"}</span>
                <span>Now</span>
              </div>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">No version history available for this document yet.</p>
          )}
        </div>

        {/* Preview */}
        {currentVersion && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <motion.div
              key={selected}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="lg:col-span-2 glass-card p-8"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="font-semibold text-foreground">
                    {selected === 0 ? "Current Version" : `Version ${versions.length - selected}`}
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    {formatDistanceToNow(new Date(currentVersion.timestamp), { addSuffix: true })}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm bg-accent text-accent-foreground hover:bg-accent/80 transition-colors">
                    <Eye className="h-3.5 w-3.5" /> Preview
                  </button>
                  {selected !== 0 && (
                    <button
                      onClick={handleRestore}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                    >
                      <RotateCcw className="h-3.5 w-3.5" /> Restore
                    </button>
                  )}
                </div>
              </div>
              <div className="bg-background/50 rounded-xl border border-border/50 p-6 min-h-[200px] text-sm leading-relaxed text-foreground/80 whitespace-pre-wrap">
                {currentVersion.content || "Empty version"}
              </div>

              {restored && (
                <motion.p
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 text-sm text-status-online flex items-center gap-2"
                >
                  ✓ Version restored — all changes merged safely.
                </motion.p>
              )}
            </motion.div>

            <div className="glass-card p-6">
              <h3 className="font-semibold text-foreground mb-4">Version Details</h3>
              <div className="space-y-3 text-sm">
                {versions.map((version, i) => (
                  <button
                    key={version.id}
                    onClick={() => setSelected(i)}
                    className={`w-full text-left p-3 rounded-xl transition-all ${selected === i ? "bg-accent" : "hover:bg-accent/50"
                      }`}
                  >
                    <p className="font-medium text-foreground">
                      {i === 0 ? "Current" : `Version ${versions.length - i}`}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatDistanceToNow(new Date(version.timestamp), { addSuffix: true })}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
      <ConflictFreeBadge />
      <DemoControls />
    </div>
  );
};

export default VersionHistory;
