export declare const SOCKET_EVENTS: {
    readonly DOCUMENT_JOIN: "document:join";
    readonly DOCUMENT_LEAVE: "document:leave";
    readonly DOCUMENT_JOINED: "document:joined";
    readonly DOCUMENT_LEFT: "document:left";
    readonly BLOCK_UPDATE: "block:update";
    readonly BLOCK_INSERT: "block:insert";
    readonly BLOCK_DELETE: "block:delete";
    readonly PRESENCE_UPDATE: "presence:update";
    readonly PRESENCE_SYNC: "presence:sync";
    readonly COMMENT_CREATED: "comment:created";
    readonly COMMENT_RESOLVED: "comment:resolved";
};
export declare const ROLE_HIERARCHY: {
    readonly OWNER: 3;
    readonly EDITOR: 2;
    readonly VIEWER: 1;
};
export declare const DEFAULT_PAGE_SIZE = 20;
export declare const RECENT_DOCS_LIMIT = 10;
export declare const JWT_ACCESS_EXPIRES = "15m";
export declare const JWT_REFRESH_EXPIRES = "7d";
export declare const CURSOR_EXPIRY_MS = 3000;
export declare const CURSOR_COLORS: readonly ["#2383E2", "#0F7B6C", "#6940A5", "#E03E3E", "#DFAB01", "#D9730D", "#0B6E99", "#AD1A72"];
