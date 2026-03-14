'use client';

import { useEffect, useRef, useState } from 'react';
import { useDocumentStore } from '@/store/documentStore';
import { getSocket } from '@/lib/socket';
import { api } from '@/lib/api';
import { SOCKET_EVENTS } from '@collabo/shared';

interface Props {
  documentId: string;
}

export function CollaborativeEditor({ documentId }: Props) {
  const document = useDocumentStore((s) => s.document);
  const blocks = useDocumentStore((s) => s.blocks);
  const updateBlockLocal = useDocumentStore((s) => s.updateBlock);

  const [title, setTitle] = useState(document?.title ?? '');
  const titleRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setTitle(document?.title ?? '');
  }, [document?.title]);

  async function handleTitleBlur() {
    if (title !== document?.title) {
      await api.patch(`/documents/${documentId}`, { title });
    }
  }

  async function handleBlockChange(blockId: string, content: Record<string, unknown>) {
    updateBlockLocal(blockId, content);
    const socket = await getSocket();
    socket.emit(SOCKET_EVENTS.BLOCK_UPDATE, { documentId, blockId, content });
  }

  async function handleAddBlock(afterOrder: number) {
    const socket = await getSocket();
    socket.emit(SOCKET_EVENTS.BLOCK_INSERT, {
      documentId,
      type: 'paragraph',
      content: { text: '' },
      order: afterOrder + 0.5,
    });
  }

  async function handleDeleteBlock(blockId: string) {
    const socket = await getSocket();
    socket.emit(SOCKET_EVENTS.BLOCK_DELETE, { documentId, blockId });
  }

  return (
    <div className="max-w-3xl mx-auto px-16 py-12">
      {/* Document title */}
      <input
        ref={titleRef}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onBlur={handleTitleBlur}
        placeholder="Untitled"
        className="w-full text-2xl font-bold text-text-primary bg-transparent border-none outline-none
                   placeholder:text-text-tertiary mb-8 resize-none"
      />

      {/* Blocks */}
      <div className="space-y-0.5">
        {blocks.length === 0 && (
          <div
            className="text-text-tertiary text-base cursor-text py-1"
            onClick={() => handleAddBlock(0)}
          >
            Press <kbd className="bg-hover px-1 rounded text-xs">Enter</kbd> to start writing,
            or type <kbd className="bg-hover px-1 rounded text-xs">/</kbd> for commands
          </div>
        )}

        {blocks.map((block, i) => (
          <BlockRenderer
            key={block.id}
            block={block}
            onChange={(content) => handleBlockChange(block.id, content)}
            onEnter={() => handleAddBlock(block.order)}
            onDelete={() => {
              if (blocks.length > 1) handleDeleteBlock(block.id);
            }}
          />
        ))}
      </div>
    </div>
  );
}

interface BlockProps {
  block: { id: string; type: string; content: Record<string, unknown>; order: number };
  onChange: (content: Record<string, unknown>) => void;
  onEnter: () => void;
  onDelete: () => void;
}

function BlockRenderer({ block, onChange, onEnter, onDelete }: BlockProps) {
  const text = (block.content.text as string) ?? '';

  function handleKeyDown(e: React.KeyboardEvent<HTMLElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onEnter();
    }
    if (e.key === 'Backspace' && text === '') {
      e.preventDefault();
      onDelete();
    }
  }

  const baseInputClass = `w-full bg-transparent border-none outline-none resize-none
                           text-text-primary placeholder:text-text-tertiary leading-relaxed`;

  switch (block.type) {
    case 'heading1':
      return (
        <input
          value={text}
          onChange={(e) => onChange({ text: e.target.value })}
          onKeyDown={handleKeyDown}
          placeholder="Heading 1"
          className={`${baseInputClass} text-2xl font-bold mt-6 mb-1`}
        />
      );
    case 'heading2':
      return (
        <input
          value={text}
          onChange={(e) => onChange({ text: e.target.value })}
          onKeyDown={handleKeyDown}
          placeholder="Heading 2"
          className={`${baseInputClass} text-lg font-semibold mt-5 mb-0.5`}
        />
      );
    case 'heading3':
      return (
        <input
          value={text}
          onChange={(e) => onChange({ text: e.target.value })}
          onKeyDown={handleKeyDown}
          placeholder="Heading 3"
          className={`${baseInputClass} text-md font-semibold mt-4`}
        />
      );
    case 'bulletedList':
      return (
        <div className="flex items-start gap-2 py-0.5">
          <span className="mt-1.5 flex-shrink-0 text-text-secondary text-xs">•</span>
          <input
            value={text}
            onChange={(e) => onChange({ text: e.target.value })}
            onKeyDown={handleKeyDown}
            placeholder="List item"
            className={`${baseInputClass} flex-1 text-base`}
          />
        </div>
      );
    case 'numberedList':
      return (
        <div className="flex items-start gap-2 py-0.5">
          <span className="mt-0.5 flex-shrink-0 text-text-secondary text-sm min-w-[20px]">
            {block.order}.
          </span>
          <input
            value={text}
            onChange={(e) => onChange({ text: e.target.value })}
            onKeyDown={handleKeyDown}
            placeholder="List item"
            className={`${baseInputClass} flex-1 text-base`}
          />
        </div>
      );
    case 'todo':
      return (
        <div className="flex items-center gap-2 py-0.5">
          <input
            type="checkbox"
            checked={!!block.content.checked}
            onChange={(e) => onChange({ text, checked: e.target.checked })}
            className="w-4 h-4 rounded border-border accent-accent-blue flex-shrink-0"
          />
          <input
            value={text}
            onChange={(e) => onChange({ ...block.content, text: e.target.value })}
            onKeyDown={handleKeyDown}
            placeholder="To-do"
            className={`${baseInputClass} flex-1 text-base ${block.content.checked ? 'line-through text-text-secondary' : ''}`}
          />
        </div>
      );
    case 'quote':
      return (
        <div className="border-l-[3px] border-accent-blue pl-4 py-1 my-2">
          <input
            value={text}
            onChange={(e) => onChange({ text: e.target.value })}
            onKeyDown={handleKeyDown}
            placeholder="Quote"
            className={`${baseInputClass} text-text-secondary italic text-base`}
          />
        </div>
      );
    case 'code':
      return (
        <div className="bg-sidebar rounded px-4 py-3 my-2 font-mono">
          <textarea
            value={text}
            onChange={(e) => onChange({ text: e.target.value })}
            placeholder="// code…"
            rows={Math.max(2, text.split('\n').length)}
            className={`${baseInputClass} text-sm font-mono`}
          />
        </div>
      );
    case 'divider':
      return <hr className="border-border my-4" />;
    default:
      return (
        <input
          value={text}
          onChange={(e) => onChange({ text: e.target.value })}
          onKeyDown={handleKeyDown}
          placeholder="Type something…"
          className={`${baseInputClass} text-base py-0.5`}
        />
      );
  }
}
