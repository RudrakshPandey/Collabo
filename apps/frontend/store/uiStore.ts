import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type Theme = 'light' | 'dark' | 'system';

interface UIState {
  sidebarOpen: boolean;
  commentPanelOpen: boolean;
  theme: Theme;

  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  toggleCommentPanel: () => void;
  setCommentPanelOpen: (open: boolean) => void;
  setTheme: (theme: Theme) => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      sidebarOpen: true,
      commentPanelOpen: false,
      theme: 'system',

      toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      toggleCommentPanel: () => set((s) => ({ commentPanelOpen: !s.commentPanelOpen })),
      setCommentPanelOpen: (open) => set({ commentPanelOpen: open }),
      setTheme: (theme) => set({ theme }),
    }),
    { name: 'collabo-ui' },
  ),
);
