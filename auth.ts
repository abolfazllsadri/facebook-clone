import NextAuth, { type NextAuthConfig } from "next-auth";
import Google from "next-auth/providers/google";
import { upsertUser } from "@/lib/data-service/user-sync";

const authConfig: NextAuthConfig = {
  providers: [Google],
  callbacks: {
    async signIn({ user, account }) {
      // Auth.js makes a new random user.id on every sign-in (no adapter),
      // but Google's own id never changes, so that one is used everywhere
      const id = account?.providerAccountId;

      // Never block login if saving the user fails
      try {
        if (id) await upsertUser({ id, name: user.name, image: user.image });
      } catch (error) {
        console.error("Failed to save user:", error);
      }

      return true;
    },

    async jwt({ token, account }) {
      if (account?.providerAccountId) token.sub = account.providerAccountId;
      return token;
    },

    async session({ session, token }) {
      if (session.user) session.user.id = token.sub!;
      return session;
    },
  },
  pages: { signIn: "/login" },
};

export const {
  handlers: { GET, POST },
  auth,
  signIn,
  signOut,
} = NextAuth(authConfig);
