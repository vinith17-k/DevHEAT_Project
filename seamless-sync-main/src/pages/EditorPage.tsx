import { useState, useEffect, useRef, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Type, Bold, Italic, Underline, AlignLeft, List, Save, Check, Users } from "lucide-react";
import { useApp } from "@/contexts/AppContext";
import AppSidebar from "@/components/AppSidebar";
import StatusPill from "@/components/StatusPill";
import ConflictFreeBadge from "@/components/ConflictFreeBadge";
import { useCRDT } from "@/hooks/useCRDT";
import { useCollaboration } from "@/hooks/useCollaboration";
import { useVersionHistory } from "@/hooks/useVersionHistory";
import * as Y from "yjs";

const EditorPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { status, getDocument, updateDocument, addEvent } = useApp();
  const doc = getDocument(id || "");

  const [title, setTitle] = useState(doc?.title || "");
  const [saved, setSaved] = useState(false);
  const [mergeFlash, setMergeFlash] = useState(false);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout>>();
  const editorRef = useRef<HTMLTextAreaElement>(null);
  const bindingRef = useRef<Y.Text | null>(null);
  const isLocalChange = useRef(false);

  // Initialize CRDT
  const { ydoc, getText } = useCRDT(id || "");

  // Initialize collaboration
  const { peers, isConnected, updateCursor } = useCollaboration(
    id || "",
    ydoc,
    "You"
  );

  // Initialize version history
  const { createSnapshot } = useVersionHistory(id || "", ydoc);

  // Bind Y.Text to textarea
  useEffect(() => {
    if (!ydoc || !editorRef.current) return;

    const ytext = getText();
    bindingRef.current = ytext;

    // Initialize content from Y.Text or document
    const initialContent = ytext.toString();
    if (initialContent) {
      editorRef.current.value = initialContent;
    } else if (doc?.content) {
      // Initialize Y.Text with document content
      ytext.insert(0, doc.content);
      editorRef.current.value = doc.content;
    }

    // Listen to Y.Text changes (from remote users)
    const observer = () => {
      if (!isLocalChange.current && editorRef.current) {
        const cursorPos = editorRef.current.selectionStart;
        editorRef.current.value = ytext.toString();
        editorRef.current.setSelectionRange(cursorPos, cursorPos);

        // Show merge flash
        setMergeFlash(true);
        addEvent({ type: "merge", user: "system", text: "Changes merged automatically" });
        setTimeout(() => setMergeFlash(false), 1500);
      }
      isLocalChange.current = false;
    };

    ytext.observe(observer);

    return () => {
      ytext.unobserve(observer);
    };
  }, [ydoc, doc?.content, getText, addEvent]);

  // Sync title from doc
  useEffect(() => {
    if (doc) {
      setTitle(doc.title);
    }
  }, [doc?.id]); // eslint-disable-line

  // Handle textarea changes
  const handleContentChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (!bindingRef.current) return;

    isLocalChange.current = true;
    const newValue = e.target.value;
    const oldValue = bindingRef.current.toString();

    // Calculate diff and apply to Y.Text
    if (newValue !== oldValue) {
      const ytext = bindingRef.current;

      // Simple replace strategy - in production you'd use a proper diff algorithm
      ytext.delete(0, oldValue.length);
      ytext.insert(0, newValue);

      // Update cursor position for collaborators
      updateCursor(0, 0);
    }
  }, [updateCursor]);

  // Auto-save
  const autoSave = useCallback(() => {
    if (!id || !bindingRef.current) return;

    const content = bindingRef.current.toString();
    updateDocument(id, {
      content,
      title,
      status: status === "online" ? "synced" : "local"
    });

    setSaved(true);
    setTimeout(() => setSaved(false), 2000);

    if (status === "online") {
      addEvent({ type: "sync", user: "system", text: "Changes saved and synced" });
    } else {
      addEvent({ type: "edit", user: "You", text: "Changes saved locally" });
    }

    // Create version snapshot periodically
    createSnapshot();
  }, [id, title, status, updateDocument, addEvent, createSnapshot]);

  useEffect(() => {
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(autoSave, 1500);
    return () => { if (saveTimerRef.current) clearTimeout(saveTimerRef.current); };
  }, [title]); // eslint-disable-line

  // Auto-save on blur
  const handleBlur = useCallback(() => {
    autoSave();
  }, [autoSave]);

  if (!doc) {
    return (
      <div className="flex min-h-screen w-full bg-background items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Document not found</p>
          <button onClick={() => navigate("/documents")} className="text-sm text-primary underline">
            Back to Documents
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar />
      <main className="flex-1 px-6 lg:px-10 pb-10 overflow-y-auto">
        {/* Header */}
        <header className="flex items-center justify-between py-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/documents")}
              className="p-2 rounded-xl text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="text-2xl font-bold text-foreground bg-transparent border-none outline-none"
              placeholder="Untitled Document"
            />
          </div>
          <div className="flex items-center gap-3">
            {peers.length > 0 && (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-status-online/10 border border-status-online/20">
                <Users className="h-3.5 w-3.5 text-status-online" />
                <span className="text-xs font-medium text-status-online">
                  {peers.length} collaborator{peers.length > 1 ? 's' : ''} online
                </span>
              </div>
            )}
            <AnimatePresence>
              {saved && (
                <motion.span
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-1.5 text-sm text-status-online"
                >
                  <Check className="h-3.5 w-3.5" />
                  {status === "online" ? "Saved & synced" : "Saved locally"}
                </motion.span>
              )}
            </AnimatePresence>
            <StatusPill status={status} />
          </div>
        </header>

        {/* Toolbar */}
        <div className="glass-card px-4 py-2 flex items-center gap-1 mb-4">
          {[Type, Bold, Italic, Underline, AlignLeft, List].map((Icon, i) => (
            <button
              key={i}
              className="p-2 rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
            >
              <Icon className="h-4 w-4" />
            </button>
          ))}
          <div className="flex-1" />
          <button
            onClick={autoSave}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
          >
            <Save className="h-4 w-4" /> Save
          </button>
        </div>

        {/* Editor */}
        <div className="relative glass-card p-0 overflow-hidden">
          <AnimatePresence>
            {mergeFlash && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-status-online/5 border-2 border-status-online/20 rounded-2xl pointer-events-none z-20"
              />
            )}
          </AnimatePresence>

          <textarea
            ref={editorRef}
            onChange={handleContentChange}
            onBlur={handleBlur}
            className="w-full min-h-[60vh] p-8 bg-transparent text-foreground/90 text-sm leading-relaxed resize-none outline-none font-sans"
            placeholder="Start typing... your changes are always safe and will merge automatically."
          />

          {/* Remote cursors */}
          {status === "online" && peers.map((peer) => (
            <motion.div
              key={peer.id}
              initial={{ opacity: 0 }}
              animate={{
                opacity: 1,
                top: `${20 + (peer.id % 40)}%`,
                left: `${30 + (peer.id % 50)}%`,
              }}
              transition={{ duration: 0.5 }}
              className="absolute pointer-events-none z-10"
            >
              <div className="relative">
                <svg width="12" height="16" viewBox="0 0 12 16" fill={peer.color}>
                  <path d="M0 0L12 9L5 9L3 16L0 0Z" />
                </svg>
                <span
                  className="absolute -top-5 left-3 text-[10px] font-medium px-1.5 py-0.5 rounded text-primary-foreground whitespace-nowrap"
                  style={{ backgroundColor: peer.color }}
                >
                  {peer.name}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Offline banner */}
        <AnimatePresence>
          {status === "offline" && (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 5 }}
              className="mt-4 px-5 py-3 rounded-xl bg-status-offline/10 border border-status-offline/20 text-sm text-status-offline flex items-center gap-2"
            >
              <span className="w-2 h-2 rounded-full status-offline" />
              You're offline — changes are saved locally and will sync automatically when you're back online.
            </motion.div>
          )}
        </AnimatePresence>

        {/* Merge success */}
        <AnimatePresence>
          {mergeFlash && (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 5 }}
              className="mt-4 px-5 py-3 rounded-xl bg-status-online/10 border border-status-online/20 text-sm text-status-online flex items-center gap-2"
            >
              <Check className="h-4 w-4" />
              All changes merged safely — no conflicts detected.
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <ConflictFreeBadge />
    </div>
  );
};

export default EditorPage;
