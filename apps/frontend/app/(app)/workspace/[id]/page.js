"use strict";
'use client';
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = WorkspacePage;
const react_1 = require("react");
const navigation_1 = require("next/navigation");
const api_1 = require("@/lib/api");
const react_2 = require("next-auth/react");
const lucide_react_1 = require("lucide-react");
const shared_1 = require("@collabo/shared");
function WorkspacePage() {
    const { id } = (0, navigation_1.useParams)();
    const { data: session } = (0, react_2.useSession)();
    const router = (0, navigation_1.useRouter)();
    const [workspace, setWorkspace] = (0, react_1.useState)(null);
    const [loading, setLoading] = (0, react_1.useState)(true);
    const [inviteEmail, setInviteEmail] = (0, react_1.useState)('');
    const [inviteRole, setInviteRole] = (0, react_1.useState)(shared_1.Role.EDITOR);
    const [inviting, setInviting] = (0, react_1.useState)(false);
    const [inviteError, setInviteError] = (0, react_1.useState)('');
    (0, react_1.useEffect)(() => {
        api_1.api.get(`/workspaces/${id}`).then((r) => {
            setWorkspace(r.data.data);
        }).finally(() => setLoading(false));
    }, [id]);
    const currentUserMember = workspace?.members.find((m) => m.userId === session?.user?.id);
    const isOwner = currentUserMember?.role === shared_1.Role.OWNER;
    async function handleInvite(e) {
        e.preventDefault();
        setInviting(true);
        setInviteError('');
        try {
            await api_1.api.post(`/workspaces/${id}/invite`, { email: inviteEmail, role: inviteRole });
            const r = await api_1.api.get(`/workspaces/${id}`);
            setWorkspace(r.data.data);
            setInviteEmail('');
        }
        catch (err) {
            const msg = err
                ?.response?.data?.message;
            setInviteError(typeof msg === 'string' ? msg : 'Failed to invite user');
        }
        finally {
            setInviting(false);
        }
    }
    async function handleRoleChange(userId, role) {
        await api_1.api.patch(`/workspaces/${id}/members/${userId}`, { role });
        setWorkspace((prev) => prev
            ? {
                ...prev,
                members: prev.members.map((m) => m.userId === userId ? { ...m, role } : m),
            }
            : prev);
    }
    async function handleRemove(userId) {
        if (!confirm('Remove this member?'))
            return;
        await api_1.api.delete(`/workspaces/${id}/members/${userId}`);
        setWorkspace((prev) => prev
            ? { ...prev, members: prev.members.filter((m) => m.userId !== userId) }
            : prev);
    }
    if (loading) {
        return (<div className="flex items-center justify-center h-full text-text-secondary text-sm">
        Loading…
      </div>);
    }
    if (!workspace)
        return null;
    const roleColors = {
        [shared_1.Role.OWNER]: 'text-purple',
        [shared_1.Role.EDITOR]: 'text-accent-blue',
        [shared_1.Role.VIEWER]: 'text-text-secondary',
    };
    return (<div className="max-w-2xl mx-auto px-8 py-8">
      <h1 className="text-xl font-semibold text-text-primary mb-1">{workspace.name}</h1>
      <p className="text-sm text-text-secondary mb-8">/{workspace.slug}</p>

      {/* Members */}
      <section className="mb-8">
        <h2 className="text-sm font-medium text-text-secondary uppercase tracking-wide mb-4">
          Members ({workspace.members.length})
        </h2>
        <div className="space-y-1">
          {workspace.members.map((m) => (<div key={m.userId} className="flex items-center gap-3 h-10 px-3 rounded hover:bg-hover
                         transition-colors duration-micro group">
              <div className="w-7 h-7 rounded-full bg-accent-blue flex items-center justify-center
                              text-white text-xs font-medium flex-shrink-0">
                {m.user?.name?.[0]?.toUpperCase() ?? '?'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-text-primary truncate">{m.user?.name}</p>
                <p className="text-xs text-text-secondary truncate">{m.user?.email}</p>
              </div>

              {isOwner && m.userId !== session?.user?.id ? (<>
                  <select value={m.role} onChange={(e) => handleRoleChange(m.userId, e.target.value)} className="text-xs border border-border rounded px-2 h-6 bg-background
                               text-text-primary focus:outline-none focus:ring-2
                               focus:ring-accent-blue/[0.28]">
                    {Object.values(shared_1.Role).map((r) => (<option key={r} value={r}>{r}</option>))}
                  </select>
                  <button onClick={() => handleRemove(m.userId)} className="opacity-0 group-hover:opacity-100 p-1 rounded text-text-tertiary
                               hover:text-red hover:bg-red-bg transition-all">
                    <lucide_react_1.Trash2 size={13}/>
                  </button>
                </>) : (<span className={`text-xs font-medium ${roleColors[m.role]}`}>
                  {m.role}
                </span>)}
            </div>))}
        </div>
      </section>

      {/* Invite */}
      {isOwner && (<section className="border-t border-border pt-6">
          <h2 className="text-sm font-medium text-text-secondary uppercase tracking-wide mb-4">
            Invite member
          </h2>
          <form onSubmit={handleInvite} className="flex gap-2">
            <input type="email" value={inviteEmail} onChange={(e) => setInviteEmail(e.target.value)} required placeholder="colleague@example.com" className="flex-1 h-8 px-2 text-sm rounded border border-border bg-background
                         text-text-primary placeholder:text-text-tertiary
                         focus:outline-none focus:ring-2 focus:ring-accent-blue/[0.28]"/>
            <select value={inviteRole} onChange={(e) => setInviteRole(e.target.value)} className="h-8 px-2 text-sm border border-border rounded bg-background
                         text-text-primary focus:outline-none">
              <option value={shared_1.Role.EDITOR}>Editor</option>
              <option value={shared_1.Role.VIEWER}>Viewer</option>
            </select>
            <button type="submit" disabled={inviting} className="h-8 px-4 text-sm bg-accent-blue text-white rounded font-medium
                         hover:opacity-90 disabled:opacity-50 transition-opacity flex items-center gap-1.5">
              <lucide_react_1.UserPlus size={14}/>
              {inviting ? 'Inviting…' : 'Invite'}
            </button>
          </form>
          {inviteError && (<p className="text-xs text-red mt-2">{inviteError}</p>)}
        </section>)}
    </div>);
}
//# sourceMappingURL=page.js.map