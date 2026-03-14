'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { signOut, useSession } from 'next-auth/react';
import {
  ChevronDown, ChevronRight, Plus, FileText,
  Settings, LogOut, Moon, Sun, Laptop,
} from 'lucide-react';
import { api } from '@/lib/api';
import { useUIStore } from '@/store/uiStore';
import type { DocumentDto, WorkspaceDto } from '@collabo/shared';

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = useSession();
  const { theme, setTheme } = useUIStore();

  const [workspaces, setWorkspaces] = useState<(WorkspaceDto & { role: string })[]>([]);
  const [activeWorkspaceId, setActiveWorkspaceId] = useState<string | null>(null);
  const [documents, setDocuments] = useState<DocumentDto[]>([]);
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  useEffect(() => {
    api.get('/workspaces').then((r) => {
      const ws = r.data.data as (WorkspaceDto & { role: string })[];
      setWorkspaces(ws);
      if (ws.length > 0 && !activeWorkspaceId) setActiveWorkspaceId(ws[0].id);
    });
  }, []);

  useEffect(() => {
    if (!activeWorkspaceId) return;
    api.get(`/documents?workspaceId=${activeWorkspaceId}`).then((r) => {
      setDocuments(r.data.data);
    });
  }, [activeWorkspaceId]);

  const rootDocs = documents.filter((d) => !d.parentId);

  async function createDocument() {
    if (!activeWorkspaceId) return;
    const res = await api.post('/documents', { workspaceId: activeWorkspaceId });
    const doc = res.data.data as DocumentDto;
    setDocuments((prev) => [...prev, doc]);
    router.push(`/doc/${doc.id}`);
  }

  function toggleExpand(id: string) {
    setExpanded((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  function DocItem({ doc, depth = 0 }: { doc: DocumentDto; depth?: number }) {
    const children = documents.filter((d) => d.parentId === doc.id);
    const isActive = pathname === `/doc/${doc.id}`;
    const isExpanded = expanded.has(doc.id);

    return (
      <div>
        <div
          className={`group flex items-center gap-1 h-7 rounded cursor-pointer select-none
                      transition-colors duration-micro
                      ${isActive ? 'bg-selected text-text-primary' : 'text-text-secondary hover:bg-hover hover:text-text-primary'}`}
          style={{ paddingLeft: `${8 + depth * 12}px`, paddingRight: '8px' }}
        >
          {children.length > 0 ? (
            <button
              onClick={() => toggleExpand(doc.id)}
              className="flex-shrink-0 text-text-tertiary hover:text-text-secondary transition-colors"
            >
              {isExpanded
                ? <ChevronDown size={14} />
                : <ChevronRight size={14} />
              }
            </button>
          ) : (
            <span className="w-3.5 flex-shrink-0" />
          )}

          <span className="text-base flex-shrink-0">{doc.icon ?? '📄'}</span>

          <Link
            href={`/doc/${doc.id}`}
            className="flex-1 truncate text-sm"
          >
            {doc.title || 'Untitled'}
          </Link>

          <button
            onClick={async () => {
              const res = await api.post('/documents', {
                workspaceId: activeWorkspaceId,
                parentId: doc.id,
              });
              const newDoc = res.data.data as DocumentDto;
              setDocuments((prev) => [...prev, newDoc]);
              setExpanded((prev) => new Set(prev).add(doc.id));
              router.push(`/doc/${newDoc.id}`);
            }}
            className="opacity-0 group-hover:opacity-100 p-0.5 rounded hover:bg-selected transition-all"
            title="Add sub-page"
          >
            <Plus size={13} />
          </button>
        </div>

        {isExpanded && children.map((child) => (
          <DocItem key={child.id} doc={child} depth={depth + 1} />
        ))}
      </div>
    );
  }

  const themeOptions = [
    { value: 'light', icon: <Sun size={14} />, label: 'Light' },
    { value: 'dark', icon: <Moon size={14} />, label: 'Dark' },
    { value: 'system', icon: <Laptop size={14} />, label: 'System' },
  ] as const;

  return (
    <div className="h-full flex flex-col bg-sidebar text-text-primary">
      {/* Workspace header */}
      <div className="px-2 pt-3 pb-1">
        <select
          value={activeWorkspaceId ?? ''}
          onChange={(e) => setActiveWorkspaceId(e.target.value)}
          className="w-full text-sm font-medium bg-transparent border-none outline-none cursor-pointer
                     text-text-primary truncate"
        >
          {workspaces.map((ws) => (
            <option key={ws.id} value={ws.id}>{ws.name}</option>
          ))}
        </select>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-2 py-1 space-y-0.5">
        {/* Dashboard link */}
        <Link
          href="/dashboard"
          className={`flex items-center gap-2 h-7 px-2 rounded text-sm transition-colors duration-micro
                      ${pathname === '/dashboard'
                        ? 'bg-selected text-text-primary'
                        : 'text-text-secondary hover:bg-hover hover:text-text-primary'
                      }`}
        >
          <FileText size={16} />
          Dashboard
        </Link>

        {/* Divider */}
        <div className="h-px bg-border my-1" />

        {/* Document tree */}
        {rootDocs.map((doc) => (
          <DocItem key={doc.id} doc={doc} />
        ))}

        {/* New page button */}
        <button
          onClick={createDocument}
          className="flex items-center gap-2 h-7 px-2 w-full rounded text-sm
                     text-text-secondary hover:bg-hover hover:text-text-primary
                     transition-colors duration-micro"
        >
          <Plus size={16} />
          New page
        </button>
      </nav>

      {/* Footer */}
      <div className="px-2 py-2 border-t border-border space-y-0.5">
        {/* Theme toggle */}
        <div className="flex items-center gap-1 px-2 py-1">
          {themeOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setTheme(opt.value)}
              title={opt.label}
              className={`flex-1 flex items-center justify-center h-6 rounded text-xs transition-colors
                          ${theme === opt.value
                            ? 'bg-selected text-text-primary'
                            : 'text-text-tertiary hover:text-text-secondary'
                          }`}
            >
              {opt.icon}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 h-7 px-2 rounded text-sm text-text-secondary truncate">
          <div className="w-5 h-5 rounded-full bg-accent-blue flex items-center justify-center
                          text-white text-xs font-medium flex-shrink-0">
            {session?.user?.name?.[0]?.toUpperCase() ?? '?'}
          </div>
          <span className="truncate text-xs">{session?.user?.name}</span>
        </div>

        <button
          onClick={() => signOut({ callbackUrl: '/login' })}
          className="flex items-center gap-2 h-7 px-2 w-full rounded text-sm
                     text-text-secondary hover:bg-hover hover:text-red transition-colors duration-micro"
        >
          <LogOut size={14} />
          Sign out
        </button>
      </div>
    </div>
  );
}
