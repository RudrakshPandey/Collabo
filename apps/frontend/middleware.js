"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = void 0;
const middleware_1 = require("next-auth/middleware");
const server_1 = require("next/server");
exports.default = (0, middleware_1.withAuth)(function middleware(req) {
    return server_1.NextResponse.next();
}, {
    callbacks: {
        authorized: ({ token }) => !!token,
    },
});
exports.config = {
    matcher: ['/dashboard/:path*', '/doc/:path*', '/workspace/:path*'],
};
//# sourceMappingURL=middleware.js.map