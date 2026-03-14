'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { FileText, Clock } from 'lucide-react';
import { api } from '@/lib/api';
import type { ActivityDto } from '@collabo/shared';

interface RecentDoc {
  id: string;
  title: string;
  icon?: string;
  updatedAt: string;
  workspace: { name: string };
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

const ACTIVITY_LABELS: Record<string, string> = {
  DOCUMENT_CREATED: 'created',
  DOCUMENT_EDITED: 'edited',
  DOCUMENT_COMMENTED: 'commented on',
  MEMBER_JOINED: 'joined',
};

export default function DashboardPage() {
  const [recent, setRecent] = useState<RecentDoc[]>([]);
  const [activity, setActivity] = useState<ActivityDto[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/dashboard/recent'),
      api.get('/dashboard/activity'),
    ]).then(([r, a]) => {
      setRecent(r.data.data);
      setActivity(a.data.data);
    }).finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full text-text-secondary text-sm">
        Loading…
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-8 py-8">
      <h1 className="text-xl font-semibold text-text-primary mb-6">Home</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Recent docs */}
        <div className="md:col-span-2">
          <h2 className="text-sm font-medium text-text-secondary uppercase tracking-wide mb-3">
            Recent
          </h2>
          {recent.length === 0 ? (
            <div className="text-sm text-text-tertiary py-8 text-center">
              No documents yet. Create one from the sidebar.
            </div>
          ) : (
            <div className="space-y-1">
              {recent.map((doc) => (
                <Link
                  key={doc.id}
                  href={`/doc/${doc.id}`}
                  className="flex items-center gap-3 h-10 px-3 rounded hover:bg-hover
                             transition-colors duration-micro group"
                >
                  <span className="text-base">{doc.icon ?? '📄'}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-text-primary truncate">
                      {doc.title || 'Untitled'}
                    </p>
                    <p className="text-xs text-text-secondary truncate">
                      {doc.workspace.name}
                    </p>
                  </div>
                  <span className="text-xs text-text-tertiary flex-shrink-0 flex items-center gap-1">
                    <Clock size={11} />
                    {timeAgo(doc.updatedAt)}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Activity feed */}
        <div>
          <h2 className="text-sm font-medium text-text-secondary uppercase tracking-wide mb-3">
            Activity
          </h2>
          {activity.length === 0 ? (
            <div className="text-sm text-text-tertiary py-8 text-center">No activity yet.</div>
          ) : (
            <div className="space-y-3">
              {activity.map((item) => (
                <div key={item.id} className="flex items-start gap-2">
                  <div
                    className="w-6 h-6 rounded-full bg-accent-blue flex items-center justify-center
                                text-white text-xs font-medium flex-shrink-0 mt-0.5"
                  >
                    {item.user?.name?.[0]?.toUpperCase() ?? '?'}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-text-primary leading-snug">
                      <span className="font-medium">{item.user?.name}</span>
                      {' '}{ACTIVITY_LABELS[item.type] ?? item.type}{' '}
                      {item.document && (
                        <Link
                          href={`/doc/${item.document.id}`}
                          className="text-accent-blue hover:underline"
                        >
                          {item.document.title || 'Untitled'}
                        </Link>
                      )}
                    </p>
                    <p className="text-xs text-text-tertiary mt-0.5">{timeAgo(item.createdAt)}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
