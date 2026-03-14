"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useDocumentStore = void 0;
const zustand_1 = require("zustand");
exports.useDocumentStore = (0, zustand_1.create)((set) => ({
    document: null,
    blocks: [],
    isDirty: false,
    setDocument: (doc) => set({ document: doc, blocks: doc.blocks, isDirty: false }),
    updateBlock: (blockId, content) => set((state) => ({
        blocks: state.blocks.map((b) => b.id === blockId ? { ...b, content } : b),
        isDirty: true,
    })),
    insertBlock: (block) => set((state) => ({
        blocks: [...state.blocks, block].sort((a, b) => a.order - b.order),
        isDirty: true,
    })),
    deleteBlock: (blockId) => set((state) => ({
        blocks: state.blocks.filter((b) => b.id !== blockId),
        isDirty: true,
    })),
    setDirty: (dirty) => set({ isDirty: dirty }),
    reset: () => set({ document: null, blocks: [], isDirty: false }),
}));
//# sourceMappingURL=documentStore.js.map