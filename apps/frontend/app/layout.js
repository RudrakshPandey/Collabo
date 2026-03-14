"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.metadata = void 0;
exports.default = RootLayout;
const google_1 = require("next/font/google");
require("./globals.css");
const providers_1 = require("./providers");
const inter = (0, google_1.Inter)({
    subsets: ['latin'],
    variable: '--font-inter',
    display: 'swap',
});
exports.metadata = {
    title: 'Collabo — Real-Time Collaborative Docs',
    description: 'A real-time collaborative document editing platform',
};
function RootLayout({ children }) {
    return (<html lang="en" suppressHydrationWarning>
      <body className={inter.variable}>
        <providers_1.Providers>{children}</providers_1.Providers>
      </body>
    </html>);
}
//# sourceMappingURL=layout.js.map