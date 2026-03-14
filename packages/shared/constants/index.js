"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CURSOR_COLORS = exports.CURSOR_EXPIRY_MS = exports.JWT_REFRESH_EXPIRES = exports.JWT_ACCESS_EXPIRES = exports.RECENT_DOCS_LIMIT = exports.DEFAULT_PAGE_SIZE = exports.ROLE_HIERARCHY = exports.SOCKET_EVENTS = void 0;
exports.SOCKET_EVENTS = {
    DOCUMENT_JOIN: 'document:join',
    DOCUMENT_LEAVE: 'document:leave',
    DOCUMENT_JOINED: 'document:joined',
    DOCUMENT_LEFT: 'document:left',
    BLOCK_UPDATE: 'block:update',
    BLOCK_INSERT: 'block:insert',
    BLOCK_DELETE: 'block:delete',
    PRESENCE_UPDATE: 'presence:update',
    PRESENCE_SYNC: 'presence:sync',
    COMMENT_CREATED: 'comment:created',
    COMMENT_RESOLVED: 'comment:resolved',
};
exports.ROLE_HIERARCHY = {
    OWNER: 3,
    EDITOR: 2,
    VIEWER: 1,
};
exports.DEFAULT_PAGE_SIZE = 20;
exports.RECENT_DOCS_LIMIT = 10;
exports.JWT_ACCESS_EXPIRES = '15m';
exports.JWT_REFRESH_EXPIRES = '7d';
exports.CURSOR_EXPIRY_MS = 3000;
exports.CURSOR_COLORS = [
    '#2383E2',
    '#0F7B6C',
    '#6940A5',
    '#E03E3E',
    '#DFAB01',
    '#D9730D',
    '#0B6E99',
    '#AD1A72',
];
//# sourceMappingURL=index.js.map