import { useEffect, useRef, useCallback, useState } from 'react';
import * as Y from 'yjs';
import { WebsocketProvider } from 'y-websocket';
import * as awarenessProtocol from 'y-protocols/awareness';

export interface Peer {
    id: number;
    name: string;
    color: string;
    cursor?: {
        line: number;
        column: number;
    };
}

const COLORS = [
    '#4A90D9', // Blue
    '#50B87A', // Green
    '#E67E22', // Orange
    '#9B59B6', // Purple
    '#E74C3C', // Red
    '#1ABC9C', // Teal
];

// Use a public demo server for the prototype
// In production, you'd deploy your own y-websocket server
const WS_URL = 'wss://demos.yjs.dev';

export function useCollaboration(documentId: string, ydoc: Y.Doc | null, userName: string = 'Anonymous') {
    const providerRef = useRef<WebsocketProvider | null>(null);
    const [peers, setPeers] = useState<Peer[]>([]);
    const [isConnected, setIsConnected] = useState(false);

    useEffect(() => {
        if (!ydoc) return;

        // Create WebSocket provider
        const provider = new WebsocketProvider(WS_URL, `mergefree-${documentId}`, ydoc);
        providerRef.current = provider;

        const awareness = provider.awareness;

        // Set local user info
        const userId = Math.floor(Math.random() * 1000000);
        const userColor = COLORS[userId % COLORS.length];

        awareness.setLocalStateField('user', {
            name: userName,
            color: userColor,
            id: userId,
        });

        // Listen to connection status
        const handleStatus = ({ status }: { status: string }) => {
            setIsConnected(status === 'connected');
        };

        provider.on('status', handleStatus);

        // Listen to awareness changes (other users)
        const handleAwarenessChange = () => {
            const states = awareness.getStates();
            const peerList: Peer[] = [];

            states.forEach((state, clientId) => {
                if (clientId !== awareness.clientID && state.user) {
                    peerList.push({
                        id: clientId,
                        name: state.user.name || 'Anonymous',
                        color: state.user.color || '#999',
                        cursor: state.cursor,
                    });
                }
            });

            setPeers(peerList);
        };

        awareness.on('change', handleAwarenessChange);

        return () => {
            provider.off('status', handleStatus);
            awareness.off('change', handleAwarenessChange);
            provider.destroy();
        };
    }, [ydoc, documentId, userName]);

    const updateCursor = useCallback((line: number, column: number) => {
        if (providerRef.current) {
            providerRef.current.awareness.setLocalStateField('cursor', { line, column });
        }
    }, []);

    const getAwareness = useCallback(() => {
        return providerRef.current?.awareness || null;
    }, []);

    const disconnect = useCallback(() => {
        providerRef.current?.disconnect();
    }, []);

    const connect = useCallback(() => {
        providerRef.current?.connect();
    }, []);

    return {
        peers,
        isConnected,
        updateCursor,
        getAwareness,
        disconnect,
        connect,
    };
}
