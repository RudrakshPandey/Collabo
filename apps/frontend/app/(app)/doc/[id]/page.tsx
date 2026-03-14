'use client';

import { useEffect, useState, useCallback } from 'react';
import { useParams } from 'next/navigation';
import { api } from '@/lib/api';
import { getSocket } from '@/lib/socket';
import { useDocumentStore } from '@/store/documentStore';
import { usePresenceStore } from '@/store/presenceStore';
import { useUIStore } from '@/store/uiStore';
import { SOCKET_EVENTS } from '@collabo/shared';
import { CollaborativeEditor } from '@/components/editor/CollaborativeEditor';
import { CommentPanel } from '@/components/comments/CommentPanel';
import type { DocumentDto, BlockDto } from '@collabo/shared';

export default function DocPage() {
  const { id } = useParams<{ id: string }>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const setDocument = useDocumentStore((s) => s.setDocument);
  const updateBlock = useDocumentStore((s) => s.updateBlock);
  const insertBlock = useDocumentStore((s) => s.insertBlock);
  const deleteBlock = useDocumentStore((s) => s.deleteBlock);
  const reset = useDocumentStore((s) => s.reset);

  const setUsers = usePresenceStore((s) => s.setUsers);
  const resetPresence = usePresenceStore((s) => s.reset);

  const commentPanelOpen = useUIStore((s) => s.commentPanelOpen);

  useEffect(() => {
    let mounted = true;

    async function init() {
      try {
        const res = await api.get(`/documents/${id}`);
        const doc = res.data.data as DocumentDto & { blocks: BlockDto[] };
        if (mounted) setDocument(doc);

        // Set up socket
        const socket = await getSocket();
        socket.emit(SOCKET_EVENTS.DOCUMENT_JOIN, { documentId: id });

        socket.on(SOCKET_EVENTS.BLOCK_UPDATE, (payload: { blockId: string; content: Record<string, unknown> }) => {
          if (mounted) updateBlock(payload.blockId, payload.content);
        });
        socket.on(SOCKET_EVENTS.BLOCK_INSERT, (payload: { block: BlockDto }) => {
          if (mounted) insertBlock(payload.block);
        });
        socket.on(SOCKET_EVENTS.BLOCK_DELETE, (payload: { blockId: string }) => {
          if (mounted) deleteBlock(payload.blockId);
        });
        socket.on(SOCKET_EVENTS.PRESENCE_SYNC, (payload: { users: Parameters<typeof setUsers>[0] }) => {
          if (mounted) setUsers(payload.users);
        });
      } catch {
        if (mounted) setError('Failed to load document');
      } finally {
        if (mounted) setLoading(false);
      }
    }

    init();

    return () => {
      mounted = false;
      getSocket().then((socket) => {
        socket.emit(SOCKET_EVENTS.DOCUMENT_LEAVE, { documentId: id });
        socket.off(SOCKET_EVENTS.BLOCK_UPDATE);
        socket.off(SOCKET_EVENTS.BLOCK_INSERT);
        socket.off(SOCKET_EVENTS.BLOCK_DELETE);
        socket.off(SOCKET_EVENTS.PRESENCE_SYNC);
      });
      reset();
      resetPresence();
    };
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full text-text-secondary text-sm">
        Loading…
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-full text-red text-sm">{error}</div>
    );
  }

  return (
    <div className="flex h-full overflow-hidden">
      <div className="flex-1 overflow-auto">
        <CollaborativeEditor documentId={id} />
      </div>

      {commentPanelOpen && (
        <aside className="w-comment-panel flex-shrink-0 border-l border-border overflow-y-auto">
          <CommentPanel documentId={id} />
        </aside>
      )}
    </div>
  );
}
