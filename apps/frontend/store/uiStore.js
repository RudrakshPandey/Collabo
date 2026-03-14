"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useUIStore = void 0;
const zustand_1 = require("zustand");
const middleware_1 = require("zustand/middleware");
exports.useUIStore = (0, zustand_1.create)()((0, middleware_1.persist)((set) => ({
    sidebarOpen: true,
    commentPanelOpen: false,
    theme: 'system',
    toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
    setSidebarOpen: (open) => set({ sidebarOpen: open }),
    toggleCommentPanel: () => set((s) => ({ commentPanelOpen: !s.commentPanelOpen })),
    setCommentPanelOpen: (open) => set({ commentPanelOpen: open }),
    setTheme: (theme) => set({ theme }),
}), { name: 'collabo-ui' }));
//# sourceMappingURL=uiStore.js.map