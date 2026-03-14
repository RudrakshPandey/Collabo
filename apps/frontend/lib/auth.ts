import type { NextAuthOptions } from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import CredentialsProvider from 'next-auth/providers/credentials';
import { api } from './api';

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;
        try {
          const res = await api.post('/auth/login', {
            email: credentials.email,
            password: credentials.password,
          });
          const { accessToken } = res.data.data;
          // Decode payload to get user info
          const payload = JSON.parse(
            Buffer.from(accessToken.split('.')[1], 'base64').toString(),
          );
          return { id: payload.sub, email: payload.email, accessToken };
        } catch {
          return null;
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user, account }) {
      if (user) {
        token.id = user.id;
        token.accessToken = (user as { accessToken?: string }).accessToken;
      }
      if (account?.provider === 'google') {
        // Exchange Google token for our JWT
        try {
          const res = await api.get(
            `/auth/google/callback?code=${account.access_token}`,
          );
          token.accessToken = res.data?.accessToken;
        } catch {
          // OAuth flow handled server-side via redirect
        }
      }
      return token;
    },
    async session({ session, token }) {
      session.user.id = token.id as string;
      (session as { accessToken?: string }).accessToken = token.accessToken as string;
      return session;
    },
  },
  pages: {
    signIn: '/login',
    error: '/login',
  },
  session: { strategy: 'jwt' },
};
