import { upsertUser } from "@/lib/data-service/users";
import NextAuth, { NextAuthConfig } from "next-auth";
import Google from "next-auth/providers/google";

const authConfig: NextAuthConfig = {
  providers: [Google],
  callbacks: {
    async signIn({ user }) {
      // Save the user on every login; never block login if this fails
      try {
        if (user.id) {
          await upsertUser({
            id: user.id,
            name: user.name,
            image: user.image,
          });
        }
      } catch (error) {
        console.error("Failed to save user:", error);
      }

      return true;
    },
    async session({ session, token }) {
      if (session.user) session.user.id = token.sub!;
      return session;
    },
  },
  pages: { signIn: "/auth/login" },
};

export const {
  handlers: { GET, POST },
  auth,
  signIn,
  signOut,
} = NextAuth(authConfig);
