import { create } from 'zustand';
import type { DocumentDto, BlockDto } from '@collabo/shared';

interface DocumentState {
  document: (DocumentDto & { blocks: BlockDto[] }) | null;
  blocks: BlockDto[];
  isDirty: boolean;

  setDocument: (doc: DocumentDto & { blocks: BlockDto[] }) => void;
  updateBlock: (blockId: string, content: Record<string, unknown>) => void;
  insertBlock: (block: BlockDto) => void;
  deleteBlock: (blockId: string) => void;
  setDirty: (dirty: boolean) => void;
  reset: () => void;
}

export const useDocumentStore = create<DocumentState>((set) => ({
  document: null,
  blocks: [],
  isDirty: false,

  setDocument: (doc) => set({ document: doc, blocks: doc.blocks, isDirty: false }),

  updateBlock: (blockId, content) =>
    set((state) => ({
      blocks: state.blocks.map((b) =>
        b.id === blockId ? { ...b, content } : b,
      ),
      isDirty: true,
    })),

  insertBlock: (block) =>
    set((state) => ({
      blocks: [...state.blocks, block].sort((a, b) => a.order - b.order),
      isDirty: true,
    })),

  deleteBlock: (blockId) =>
    set((state) => ({
      blocks: state.blocks.filter((b) => b.id !== blockId),
      isDirty: true,
    })),

  setDirty: (dirty) => set({ isDirty: dirty }),

  reset: () => set({ document: null, blocks: [], isDirty: false }),
}));
