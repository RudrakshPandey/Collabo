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
export declare const useUIStore: import("zustand").UseBoundStore<Omit<import("zustand").StoreApi<UIState>, "persist"> & {
    persist: {
        setOptions: (options: Partial<import("zustand/middleware").PersistOptions<UIState, UIState>>) => void;
        clearStorage: () => void;
        rehydrate: () => Promise<void> | void;
        hasHydrated: () => boolean;
        onHydrate: (fn: (state: UIState) => void) => () => void;
        onFinishHydration: (fn: (state: UIState) => void) => () => void;
        getOptions: () => Partial<import("zustand/middleware").PersistOptions<UIState, UIState>>;
    };
}>;
export {};
//# sourceMappingURL=uiStore.d.ts.map