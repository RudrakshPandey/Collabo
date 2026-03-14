"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = AppLayout;
const navigation_1 = require("next/navigation");
const next_auth_1 = require("next-auth");
const auth_1 = require("@/lib/auth");
const AppShell_1 = require("@/components/layout/AppShell");
async function AppLayout({ children }) {
    const session = await (0, next_auth_1.getServerSession)(auth_1.authOptions);
    if (!session)
        (0, navigation_1.redirect)('/login');
    return <AppShell_1.AppShell>{children}</AppShell_1.AppShell>;
}
//# sourceMappingURL=layout.js.map