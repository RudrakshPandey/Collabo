"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authOptions = void 0;
const google_1 = __importDefault(require("next-auth/providers/google"));
const credentials_1 = __importDefault(require("next-auth/providers/credentials"));
const api_1 = require("./api");
exports.authOptions = {
    providers: [
        (0, google_1.default)({
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        }),
        (0, credentials_1.default)({
            name: 'credentials',
            credentials: {
                email: { label: 'Email', type: 'email' },
                password: { label: 'Password', type: 'password' },
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password)
                    return null;
                try {
                    const res = await api_1.api.post('/auth/login', {
                        email: credentials.email,
                        password: credentials.password,
                    });
                    const { accessToken } = res.data.data;
                    // Decode payload to get user info
                    const payload = JSON.parse(Buffer.from(accessToken.split('.')[1], 'base64').toString());
                    return { id: payload.sub, email: payload.email, accessToken };
                }
                catch {
                    return null;
                }
            },
        }),
    ],
    callbacks: {
        async jwt({ token, user, account }) {
            if (user) {
                token.id = user.id;
                token.accessToken = user.accessToken;
            }
            if (account?.provider === 'google') {
                // Exchange Google token for our JWT
                try {
                    const res = await api_1.api.get(`/auth/google/callback?code=${account.access_token}`);
                    token.accessToken = res.data?.accessToken;
                }
                catch {
                    // OAuth flow handled server-side via redirect
                }
            }
            return token;
        },
        async session({ session, token }) {
            session.user.id = token.id;
            session.accessToken = token.accessToken;
            return session;
        },
    },
    pages: {
        signIn: '/login',
        error: '/login',
    },
    session: { strategy: 'jwt' },
};
//# sourceMappingURL=auth.js.map