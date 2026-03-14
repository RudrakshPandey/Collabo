// ─── Socket Event Names ────────────────────────────────────────────────────────

export const SOCKET_EVENTS = {
  // Connection
  DOCUMENT_JOIN: 'document:join',
  DOCUMENT_LEAVE: 'document:leave',
  DOCUMENT_JOINED: 'document:joined',
  DOCUMENT_LEFT: 'document:left',

  // Block operations
  BLOCK_UPDATE: 'block:update',
  BLOCK_INSERT: 'block:insert',
  BLOCK_DELETE: 'block:delete',

  // Presence
  PRESENCE_UPDATE: 'presence:update',
  PRESENCE_SYNC: 'presence:sync',

  // Comments
  COMMENT_CREATED: 'comment:created',
  COMMENT_RESOLVED: 'comment:resolved',
} as const;

// ─── Role Hierarchy ────────────────────────────────────────────────────────────

export const ROLE_HIERARCHY = {
  OWNER: 3,
  EDITOR: 2,
  VIEWER: 1,
} as const;

// ─── Pagination ────────────────────────────────────────────────────────────────

export const DEFAULT_PAGE_SIZE = 20;
export const RECENT_DOCS_LIMIT = 10;

// ─── JWT ──────────────────────────────────────────────────────────────────────

export const JWT_ACCESS_EXPIRES = '15m';
export const JWT_REFRESH_EXPIRES = '7d';

// ─── Cursor Presence ──────────────────────────────────────────────────────────

export const CURSOR_EXPIRY_MS = 3000;

// ─── Cursor Colors (deterministic by user ID hash) ────────────────────────────

export const CURSOR_COLORS = [
  '#2383E2', // blue
  '#0F7B6C', // green
  '#6940A5', // purple
  '#E03E3E', // red
  '#DFAB01', // yellow
  '#D9730D', // orange
  '#0B6E99', // teal
  '#AD1A72', // pink
] as const;
