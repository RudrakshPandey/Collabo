'use client';

import { useEffect, useState } from 'react';
import { Check, CornerDownRight, X } from 'lucide-react';
import { api } from '@/lib/api';
import type { CommentDto } from '@collabo/shared';

interface Props {
  documentId: string;
}

function timeAgo(date: string) {
  const diff = Date.now() - new Date(date).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

function Avatar({ name, size = 24 }: { name: string; size?: number }) {
  return (
    <div
      className="rounded-full bg-accent-blue flex items-center justify-center
                 text-white font-medium flex-shrink-0"
      style={{ width: size, height: size, fontSize: size * 0.45 }}
    >
      {name[0]?.toUpperCase()}
    </div>
  );
}

function CommentCard({
  comment,
  onResolved,
}: {
  comment: CommentDto;
  onResolved: (id: string) => void;
}) {
  const [replyText, setReplyText] = useState('');
  const [showReply, setShowReply] = useState(false);
  const [replies, setReplies] = useState(comment.replies ?? []);

  async function handleResolve() {
    await api.patch(`/comments/${comment.id}/resolve`);
    onResolved(comment.id);
  }

  async function handleReply() {
    if (!replyText.trim()) return;
    const res = await api.post(`/comments/${comment.id}/replies`, { text: replyText });
    setReplies((prev) => [...prev, res.data.data]);
    setReplyText('');
    setShowReply(false);
  }

  return (
    <div
      className={`p-3 rounded border border-border bg-background transition-opacity
                  ${comment.resolved ? 'opacity-60' : 'opacity-100'}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Avatar name={comment.author?.name ?? '?'} size={24} />
          <div>
            <p className="text-sm font-semibold text-text-primary leading-none">
              {comment.author?.name}
            </p>
            <p className="text-xs text-text-secondary mt-0.5">{timeAgo(comment.createdAt)}</p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          {comment.resolved && (
            <span className="text-xs text-green bg-green-bg px-2 py-0.5 rounded-sm font-medium">
              Resolved
            </span>
          )}
          <button
            onClick={handleResolve}
            title={comment.resolved ? 'Re-open' : 'Resolve'}
            className="p-1 rounded text-text-secondary hover:text-green hover:bg-green-bg
                       transition-colors duration-micro"
          >
            <Check size={14} />
          </button>
        </div>
      </div>

      {/* Body */}
      <p className="text-sm text-text-primary leading-relaxed">{comment.text}</p>

      {/* Replies */}
      {replies.length > 0 && (
        <div className="mt-3 space-y-3 pl-3 border-l border-border">
          {replies.map((reply) => (
            <div key={reply.id} className="flex items-start gap-2">
              <Avatar name={reply.author?.name ?? '?'} size={20} />
              <div>
                <p className="text-xs font-semibold text-text-primary">{reply.author?.name}</p>
                <p className="text-sm text-text-primary mt-0.5">{reply.text}</p>
                <p className="text-xs text-text-tertiary mt-0.5">{timeAgo(reply.createdAt)}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Reply input */}
      {showReply ? (
        <div className="mt-3 flex items-start gap-2">
          <CornerDownRight size={14} className="text-text-tertiary mt-1.5 flex-shrink-0" />
          <div className="flex-1">
            <textarea
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder="Reply…"
              rows={2}
              autoFocus
              className="w-full text-sm bg-sidebar border border-border rounded px-2 py-1.5
                         text-text-primary placeholder:text-text-tertiary resize-none
                         focus:outline-none focus:ring-2 focus:ring-accent-blue/[0.28]"
            />
            <div className="flex gap-2 mt-1.5">
              <button
                onClick={handleReply}
                disabled={!replyText.trim()}
                className="h-6 px-3 text-xs bg-accent-blue text-white rounded
                           hover:opacity-90 disabled:opacity-40 transition-opacity"
              >
                Reply
              </button>
              <button
                onClick={() => { setShowReply(false); setReplyText(''); }}
                className="h-6 px-3 text-xs text-text-secondary hover:text-text-primary
                           hover:bg-hover rounded transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setShowReply(true)}
          className="mt-2 text-xs text-text-secondary hover:text-text-primary transition-colors"
        >
          Reply
        </button>
      )}
    </div>
  );
}

export function CommentPanel({ documentId }: Props) {
  const [comments, setComments] = useState<CommentDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'open' | 'resolved'>('open');

  useEffect(() => {
    api.get(`/documents/${documentId}/comments`).then((r) => {
      setComments(r.data.data);
    }).finally(() => setLoading(false));
  }, [documentId]);

  function handleResolved(id: string) {
    setComments((prev) =>
      prev.map((c) => (c.id === id ? { ...c, resolved: !c.resolved } : c)),
    );
  }

  const filtered = comments.filter((c) =>
    filter === 'open' ? !c.resolved : c.resolved,
  );

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border flex-shrink-0">
        <h3 className="text-sm font-medium text-text-primary">Comments</h3>
        <div className="flex items-center gap-1">
          {(['open', 'resolved'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`h-6 px-2.5 text-xs rounded capitalize transition-colors
                          ${filter === f
                            ? 'bg-selected text-text-primary'
                            : 'text-text-secondary hover:bg-hover'
                          }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Comment list */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {loading && (
          <p className="text-xs text-text-tertiary text-center py-4">Loading…</p>
        )}
        {!loading && filtered.length === 0 && (
          <p className="text-xs text-text-tertiary text-center py-8">
            {filter === 'open' ? 'No open comments.' : 'No resolved comments.'}
          </p>
        )}
        {filtered.map((c) => (
          <CommentCard key={c.id} comment={c} onResolved={handleResolved} />
        ))}
      </div>
    </div>
  );
}
