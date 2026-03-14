"use strict";
'use client';
Object.defineProperty(exports, "__esModule", { value: true });
exports.Providers = Providers;
const react_1 = require("next-auth/react");
const react_2 = require("react");
const uiStore_1 = require("@/store/uiStore");
function ThemeWatcher() {
    const theme = (0, uiStore_1.useUIStore)((s) => s.theme);
    (0, react_2.useEffect)(() => {
        const root = document.documentElement;
        if (theme === 'dark') {
            root.classList.add('dark');
        }
        else if (theme === 'light') {
            root.classList.remove('dark');
        }
        else {
            // system
            const mq = window.matchMedia('(prefers-color-scheme: dark)');
            root.classList.toggle('dark', mq.matches);
        }
    }, [theme]);
    return null;
}
function Providers({ children }) {
    return (<react_1.SessionProvider>
      <ThemeWatcher />
      {children}
    </react_1.SessionProvider>);
}
//# sourceMappingURL=providers.js.map