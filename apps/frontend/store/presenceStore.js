"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.usePresenceStore = void 0;
const zustand_1 = require("zustand");
exports.usePresenceStore = (0, zustand_1.create)((set) => ({
    users: [],
    setUsers: (users) => set({ users }),
    updateCursor: (userId, cursor) => set((state) => ({
        users: state.users.map((u) => u.userId === userId ? { ...u, cursor } : u),
    })),
    removeUser: (userId) => set((state) => ({
        users: state.users.filter((u) => u.userId !== userId),
    })),
    reset: () => set({ users: [] }),
}));
//# sourceMappingURL=presenceStore.js.map