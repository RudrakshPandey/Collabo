'use client';

import { PanelLeft, MessageSquare } from 'lucide-react';
import { useUIStore } from '@/store/uiStore';
import { usePresenceStore } from '@/store/presenceStore';

export function TopBar() {
  const { toggleSidebar, toggleCommentPanel } = useUIStore();
  const users = usePresenceStore((s) => s.users);

  return (
    <header className="flex items-center h-10 px-3 border-b border-border bg-background flex-shrink-0">
      {/* Toggle sidebar */}
      <button
        onClick={toggleSidebar}
        className="p-1.5 rounded text-text-secondary hover:bg-hover hover:text-text-primary
                   transition-colors duration-micro mr-2"
        title="Toggle sidebar"
      >
        <PanelLeft size={16} />
      </button>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Presence avatars */}
      {users.length > 0 && (
        <div className="flex items-center -space-x-1.5 mr-3">
          {users.slice(0, 5).map((u) => (
            <div
              key={u.userId}
              title={u.name}
              className="w-6 h-6 rounded-full border-2 border-background flex items-center justify-center
                         text-white text-xs font-medium flex-shrink-0 cursor-default"
              style={{ backgroundColor: u.color }}
            >
              {u.name[0]?.toUpperCase()}
            </div>
          ))}
          {users.length > 5 && (
            <div className="w-6 h-6 rounded-full border-2 border-background bg-hover
                            flex items-center justify-center text-xs text-text-secondary">
              +{users.length - 5}
            </div>
          )}
        </div>
      )}

      {/* Toggle comment panel */}
      <button
        onClick={toggleCommentPanel}
        className="p-1.5 rounded text-text-secondary hover:bg-hover hover:text-text-primary
                   transition-colors duration-micro"
        title="Toggle comments"
      >
        <MessageSquare size={16} />
      </button>
    </header>
  );
}
