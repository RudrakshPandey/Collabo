export interface PresenceUser {
    userId: string;
    name: string;
    color: string;
    cursor?: {
        blockId: string;
        offset: number;
    };
}
interface PresenceState {
    users: PresenceUser[];
    setUsers: (users: PresenceUser[]) => void;
    updateCursor: (userId: string, cursor: PresenceUser['cursor']) => void;
    removeUser: (userId: string) => void;
    reset: () => void;
}
export declare const usePresenceStore: import("zustand").UseBoundStore<import("zustand").StoreApi<PresenceState>>;
export {};
//# sourceMappingURL=presenceStore.d.ts.map