"use strict";
'use client';
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppShell = AppShell;
const uiStore_1 = require("@/store/uiStore");
const Sidebar_1 = require("./Sidebar");
const TopBar_1 = require("./TopBar");
function AppShell({ children }) {
    const sidebarOpen = (0, uiStore_1.useUIStore)((s) => s.sidebarOpen);
    return (<div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar */}
      <aside className="flex-shrink-0 overflow-hidden transition-[width] duration-panel ease-out border-r border-border" style={{ width: sidebarOpen ? '240px' : '0px' }}>
        <div className="w-[240px] h-full">
          <Sidebar_1.Sidebar />
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <TopBar_1.TopBar />
        <main className="flex-1 overflow-auto">{children}</main>
      </div>
    </div>);
}
//# sourceMappingURL=AppShell.js.map