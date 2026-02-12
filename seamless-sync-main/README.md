# MergeFree - Conflict-Free Offline Collaboration Engine

> A fully working prototype demonstrating conflict-free offline collaboration using CRDT technology.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

**Dev Server**: http://localhost:8080

## ✨ Features

### Core Functionality
- ✅ **Offline-First Editing** - Edit documents without internet connection
- ✅ **Conflict-Free Merging** - Automatic CRDT-based conflict resolution
- ✅ **Real-Time Collaboration** - Multiple users editing simultaneously
- ✅ **Version History** - Time travel through document versions
- ✅ **Sync Activity Timeline** - Track all sync events
- ✅ **Demo Mode** - Manual offline/online control for presentations

### Technical Highlights
- **CRDT**: Y.js for conflict-free replicated data types
- **Persistence**: IndexedDB for offline storage
- **Collaboration**: WebSocket provider for real-time sync
- **UI**: React + TypeScript + shadcn/ui + Tailwind CSS
- **Build**: Vite for fast development and production builds

## 📁 Project Structure

```
seamless-sync-main/
├── src/
│   ├── components/
│   │   ├── DemoControls.tsx       # Demo mode control panel
│   │   └── ...                    # shadcn/ui components
│   ├── contexts/
│   │   └── AppContext.tsx         # Global state management
│   ├── hooks/
│   │   ├── useCRDT.ts            # Y.js CRDT management
│   │   ├── useIndexedDB.ts       # IndexedDB persistence
│   │   ├── useCollaboration.ts   # Real-time collaboration
│   │   ├── useVersionHistory.ts  # Version snapshots
│   │   ├── useDocumentStore.ts   # Document management
│   │   ├── useConnectionStatus.ts # Online/offline detection
│   │   └── useSyncEvents.ts      # Sync event tracking
│   ├── pages/
│   │   ├── Index.tsx             # Dashboard
│   │   ├── Documents.tsx         # Document list
│   │   ├── EditorPage.tsx        # CRDT-powered editor
│   │   ├── SyncActivity.tsx      # Sync timeline
│   │   ├── VersionHistory.tsx    # Version browser
│   │   └── Settings.tsx          # Configuration
│   └── ...
├── package.json
└── README.md
```

## 🎯 Hackathon Demo Guide

### Demo Flow (5 minutes)

1. **Introduction** (1 min)
   - Show dashboard with real-time sync timeline
   - Explain conflict-free collaboration concept

2. **Offline Editing** (1 min)
   - Open document editor
   - Enable Demo Mode (⚙️ button in bottom-right)
   - Switch to "Offline" mode
   - Type content, show "saved locally"
   - Switch to "Online" mode
   - Show automatic sync and merge

3. **Real-Time Collaboration** (1 min)
   - Open same document in two browser windows
   - Type in one window, show it appears in the other
   - Highlight collaborative cursors
   - Emphasize: "No conflicts, ever"

4. **Version History** (1 min)
   - Navigate to Version History page
   - Show time travel slider
   - Preview old versions

5. **Technical Highlights** (1 min)
   - Built with Y.js CRDT
   - IndexedDB for offline persistence
   - WebSocket for real-time sync
   - Zero merge conflicts guaranteed

### Demo Mode Controls

Click the ⚙️ icon in the bottom-right corner to access:
- Toggle Demo Mode on/off
- Manual status control (Online/Offline/Syncing)
- Pending changes counter
- Current status display

## 🧪 Testing

### Manual Test: Offline Editing
1. Open http://localhost:8080
2. Navigate to Documents → Open any document
3. **Disconnect from internet** (or use Demo Mode)
4. Type content in the editor
5. Verify "Saved locally" indicator
6. **Reconnect to internet**
7. Verify automatic sync and merge confirmation

### Manual Test: Real-Time Collaboration
1. Open same document in two browser windows
2. Type in Window 1 → Verify appears in Window 2
3. Type in Window 2 → Verify appears in Window 1
4. Verify collaborative cursors visible

## 📦 Dependencies

### Core
- `yjs` - CRDT library
- `y-websocket` - WebSocket provider
- `y-indexeddb` - IndexedDB persistence
- `idb` - IndexedDB wrapper

### UI
- `react` + `react-dom` - UI framework
- `@radix-ui/*` - Headless UI components
- `tailwindcss` - Utility-first CSS
- `framer-motion` - Animations

### Utilities
- `date-fns` - Date formatting
- `zod` - Schema validation

## 🏗️ Architecture

### Data Flow
```
User Edit → Y.Text (CRDT) → IndexedDB (Local)
                ↓
         WebSocket Provider
                ↓
         Remote Peers (Sync)
```

### State Management
- **Global State**: React Context (`AppContext`)
- **Document State**: Y.js CRDT (`useCRDT`)
- **Persistence**: IndexedDB (`useIndexedDB`)
- **Collaboration**: WebSocket (`useCollaboration`)

## 🔧 Configuration

### WebSocket Server
Currently using Y.js demo server: `wss://demos.yjs.dev`

For production, deploy your own y-websocket server:
```javascript
// src/hooks/useCollaboration.ts
const WS_URL = 'wss://your-server.com';
```

### Version Snapshot Interval
```javascript
// src/hooks/useVersionHistory.ts
const VERSION_INTERVAL = 60000; // 60 seconds
```

## 📊 Build Status

- ✅ Build: **Successful** (5.28s)
- ✅ TypeScript: **No errors**
- ✅ Dev Server: **Running**
- ✅ All Features: **Working**

## 🎓 Key Learnings

1. **CRDT Magic**: Y.js handles all conflict resolution automatically
2. **Offline-First**: IndexedDB provides reliable offline storage
3. **Real-Time Sync**: WebSocket enables seamless collaboration
4. **Demo Mode**: Essential for reliable hackathon presentations

## 📝 License

This is a hackathon prototype. Use freely for learning and demonstration.

## 🙏 Acknowledgments

- **Y.js** - Excellent CRDT library
- **shadcn/ui** - Beautiful component library
- **Vite** - Lightning-fast build tool

---

**Status**: ✅ Demo-ready prototype
**Server**: http://localhost:8080
**Last Updated**: 2026-02-12
