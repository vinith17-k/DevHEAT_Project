import { motion } from "framer-motion";
import { useApp } from "@/contexts/AppContext";
import AppSidebar from "@/components/AppSidebar";
import HeaderBar from "@/components/HeaderBar";
import CollaborationCard from "@/components/CollaborationCard";
import DocumentEditorCard from "@/components/DocumentEditorCard";
import SyncTimeline from "@/components/SyncTimeline";
import OfflineActivityCard from "@/components/OfflineActivityCard";
import SyncMapCard from "@/components/SyncMapCard";
import ConflictFreeBadge from "@/components/ConflictFreeBadge";
import DemoControls from "@/components/DemoControls";

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" as const },
  }),
};

const Index = () => {
  const { status } = useApp();

  return (
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar />

      <main className="flex-1 px-6 lg:px-10 pb-10 overflow-y-auto">
        <HeaderBar status={status} documentName="Q1 Strategy Document" />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <motion.div className="lg:col-span-2" custom={0} initial="hidden" animate="visible" variants={cardVariants}>
            <DocumentEditorCard isOffline={status === "offline"} />
          </motion.div>

          <div className="space-y-5">
            <motion.div custom={1} initial="hidden" animate="visible" variants={cardVariants}>
              <CollaborationCard />
            </motion.div>
            <motion.div custom={2} initial="hidden" animate="visible" variants={cardVariants}>
              <SyncTimeline />
            </motion.div>
          </div>

          <motion.div custom={3} initial="hidden" animate="visible" variants={cardVariants}>
            <OfflineActivityCard />
          </motion.div>
          <motion.div custom={4} initial="hidden" animate="visible" variants={cardVariants} className="lg:col-span-2">
            <SyncMapCard />
          </motion.div>
        </div>
      </main>

      <ConflictFreeBadge />
      <DemoControls />
    </div>
  );
};

export default Index;

