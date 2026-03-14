import { create } from 'zustand';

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

export const usePresenceStore = create<PresenceState>((set) => ({
  users: [],

  setUsers: (users) => set({ users }),

  updateCursor: (userId, cursor) =>
    set((state) => ({
      users: state.users.map((u) =>
        u.userId === userId ? { ...u, cursor } : u,
      ),
    })),

  removeUser: (userId) =>
    set((state) => ({
      users: state.users.filter((u) => u.userId !== userId),
    })),

  reset: () => set({ users: [] }),
}));
