import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wifi, WifiOff, RefreshCw, X, Settings2 } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { ConnectionStatus } from '@/hooks/useConnectionStatus';

export default function DemoControls() {
    const { demoMode, toggleDemoMode, setDemoStatus, status, pendingChanges } = useApp();
    const [isExpanded, setIsExpanded] = useState(false);

    if (!demoMode && !isExpanded) {
        return (
            <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={() => setIsExpanded(true)}
                className="fixed bottom-6 right-6 p-3 rounded-full bg-primary text-primary-foreground shadow-lg hover:shadow-xl transition-shadow z-50"
                title="Demo Controls"
            >
                <Settings2 className="h-5 w-5" />
            </motion.button>
        );
    }

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="fixed bottom-6 right-6 glass-card p-5 w-80 z-50"
            >
                <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-foreground flex items-center gap-2">
                        <Settings2 className="h-4 w-4" />
                        Demo Controls
                    </h3>
                    <button
                        onClick={() => setIsExpanded(false)}
                        className="p-1 rounded-lg hover:bg-accent transition-colors"
                    >
                        <X className="h-4 w-4 text-muted-foreground" />
                    </button>
                </div>

                <div className="space-y-4">
                    {/* Demo Mode Toggle */}
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-foreground">Demo Mode</span>
                        <button
                            onClick={toggleDemoMode}
                            className={`relative w-12 h-6 rounded-full transition-colors ${demoMode ? 'bg-primary' : 'bg-muted'
                                }`}
                        >
                            <motion.div
                                animate={{ x: demoMode ? 24 : 2 }}
                                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                                className="absolute top-1 w-4 h-4 bg-white rounded-full"
                            />
                        </button>
                    </div>

                    {demoMode && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="space-y-3 pt-3 border-t border-border"
                        >
                            <p className="text-xs text-muted-foreground">
                                Simulate connection status for demo purposes
                            </p>

                            {/* Status Buttons */}
                            <div className="grid grid-cols-3 gap-2">
                                <button
                                    onClick={() => setDemoStatus('online' as ConnectionStatus)}
                                    className={`p-2 rounded-lg text-xs font-medium transition-colors ${status === 'online'
                                            ? 'bg-status-online/20 text-status-online border border-status-online/30'
                                            : 'bg-muted text-muted-foreground hover:bg-accent'
                                        }`}
                                >
                                    <Wifi className="h-3 w-3 mx-auto mb-1" />
                                    Online
                                </button>
                                <button
                                    onClick={() => setDemoStatus('offline' as ConnectionStatus)}
                                    className={`p-2 rounded-lg text-xs font-medium transition-colors ${status === 'offline'
                                            ? 'bg-status-offline/20 text-status-offline border border-status-offline/30'
                                            : 'bg-muted text-muted-foreground hover:bg-accent'
                                        }`}
                                >
                                    <WifiOff className="h-3 w-3 mx-auto mb-1" />
                                    Offline
                                </button>
                                <button
                                    onClick={() => setDemoStatus('syncing' as ConnectionStatus)}
                                    className={`p-2 rounded-lg text-xs font-medium transition-colors ${status === 'syncing'
                                            ? 'bg-status-syncing/20 text-status-syncing border border-status-syncing/30'
                                            : 'bg-muted text-muted-foreground hover:bg-accent'
                                        }`}
                                >
                                    <RefreshCw className="h-3 w-3 mx-auto mb-1" />
                                    Syncing
                                </button>
                            </div>

                            {/* Current Status */}
                            <div className="p-3 rounded-lg bg-muted/50">
                                <div className="flex items-center justify-between text-xs">
                                    <span className="text-muted-foreground">Current Status:</span>
                                    <span className={`font-medium capitalize ${status === 'online' ? 'text-status-online' :
                                            status === 'offline' ? 'text-status-offline' :
                                                'text-status-syncing'
                                        }`}>
                                        {status}
                                    </span>
                                </div>
                                {pendingChanges > 0 && (
                                    <div className="flex items-center justify-between text-xs mt-2 pt-2 border-t border-border">
                                        <span className="text-muted-foreground">Pending Changes:</span>
                                        <span className="font-medium text-status-offline">{pendingChanges}</span>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    )}

                    {!demoMode && (
                        <p className="text-xs text-muted-foreground">
                            Enable demo mode to manually control connection status for presentations.
                        </p>
                    )}
                </div>
            </motion.div>
        </AnimatePresence>
    );
}
