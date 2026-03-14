"use strict";
'use client';
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = DocPage;
const react_1 = require("react");
const navigation_1 = require("next/navigation");
const api_1 = require("@/lib/api");
const socket_1 = require("@/lib/socket");
const documentStore_1 = require("@/store/documentStore");
const presenceStore_1 = require("@/store/presenceStore");
const uiStore_1 = require("@/store/uiStore");
const shared_1 = require("@collabo/shared");
const CollaborativeEditor_1 = require("@/components/editor/CollaborativeEditor");
const CommentPanel_1 = require("@/components/comments/CommentPanel");
function DocPage() {
    const { id } = (0, navigation_1.useParams)();
    const [loading, setLoading] = (0, react_1.useState)(true);
    const [error, setError] = (0, react_1.useState)('');
    const setDocument = (0, documentStore_1.useDocumentStore)((s) => s.setDocument);
    const updateBlock = (0, documentStore_1.useDocumentStore)((s) => s.updateBlock);
    const insertBlock = (0, documentStore_1.useDocumentStore)((s) => s.insertBlock);
    const deleteBlock = (0, documentStore_1.useDocumentStore)((s) => s.deleteBlock);
    const reset = (0, documentStore_1.useDocumentStore)((s) => s.reset);
    const setUsers = (0, presenceStore_1.usePresenceStore)((s) => s.setUsers);
    const resetPresence = (0, presenceStore_1.usePresenceStore)((s) => s.reset);
    const commentPanelOpen = (0, uiStore_1.useUIStore)((s) => s.commentPanelOpen);
    (0, react_1.useEffect)(() => {
        let mounted = true;
        async function init() {
            try {
                const res = await api_1.api.get(`/documents/${id}`);
                const doc = res.data.data;
                if (mounted)
                    setDocument(doc);
                // Set up socket
                const socket = await (0, socket_1.getSocket)();
                socket.emit(shared_1.SOCKET_EVENTS.DOCUMENT_JOIN, { documentId: id });
                socket.on(shared_1.SOCKET_EVENTS.BLOCK_UPDATE, (payload) => {
                    if (mounted)
                        updateBlock(payload.blockId, payload.content);
                });
                socket.on(shared_1.SOCKET_EVENTS.BLOCK_INSERT, (payload) => {
                    if (mounted)
                        insertBlock(payload.block);
                });
                socket.on(shared_1.SOCKET_EVENTS.BLOCK_DELETE, (payload) => {
                    if (mounted)
                        deleteBlock(payload.blockId);
                });
                socket.on(shared_1.SOCKET_EVENTS.PRESENCE_SYNC, (payload) => {
                    if (mounted)
                        setUsers(payload.users);
                });
            }
            catch {
                if (mounted)
                    setError('Failed to load document');
            }
            finally {
                if (mounted)
                    setLoading(false);
            }
        }
        init();
        return () => {
            mounted = false;
            (0, socket_1.getSocket)().then((socket) => {
                socket.emit(shared_1.SOCKET_EVENTS.DOCUMENT_LEAVE, { documentId: id });
                socket.off(shared_1.SOCKET_EVENTS.BLOCK_UPDATE);
                socket.off(shared_1.SOCKET_EVENTS.BLOCK_INSERT);
                socket.off(shared_1.SOCKET_EVENTS.BLOCK_DELETE);
                socket.off(shared_1.SOCKET_EVENTS.PRESENCE_SYNC);
            });
            reset();
            resetPresence();
        };
    }, [id]);
    if (loading) {
        return (<div className="flex items-center justify-center h-full text-text-secondary text-sm">
        Loading…
      </div>);
    }
    if (error) {
        return (<div className="flex items-center justify-center h-full text-red text-sm">{error}</div>);
    }
    return (<div className="flex h-full overflow-hidden">
      <div className="flex-1 overflow-auto">
        <CollaborativeEditor_1.CollaborativeEditor documentId={id}/>
      </div>

      {commentPanelOpen && (<aside className="w-comment-panel flex-shrink-0 border-l border-border overflow-y-auto">
          <CommentPanel_1.CommentPanel documentId={id}/>
        </aside>)}
    </div>);
}
//# sourceMappingURL=page.js.map