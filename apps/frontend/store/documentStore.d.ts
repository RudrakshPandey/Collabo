import type { DocumentDto, BlockDto } from '@collabo/shared';
interface DocumentState {
    document: (DocumentDto & {
        blocks: BlockDto[];
    }) | null;
    blocks: BlockDto[];
    isDirty: boolean;
    setDocument: (doc: DocumentDto & {
        blocks: BlockDto[];
    }) => void;
    updateBlock: (blockId: string, content: Record<string, unknown>) => void;
    insertBlock: (block: BlockDto) => void;
    deleteBlock: (blockId: string) => void;
    setDirty: (dirty: boolean) => void;
    reset: () => void;
}
export declare const useDocumentStore: import("zustand").UseBoundStore<import("zustand").StoreApi<DocumentState>>;
export {};
//# sourceMappingURL=documentStore.d.ts.map