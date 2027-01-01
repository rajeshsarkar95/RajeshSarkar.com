import type { NextAuthOptions } from "next-auth";
import GitHubProvider from "next-auth/providers/github";
import { getServerSession } from "next-auth";

const adminLogin = process.env.BLOG_ADMIN_GITHUB_LOGIN?.trim().toLowerCase();

export const authOptions: NextAuthOptions = {
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_ID ?? "",
      clientSecret: process.env.GITHUB_SECRET ?? "",
    }),
  ],
  session: { strategy: "jwt" },
  callbacks: {
    async signIn({ profile }) {
      const login =
        profile && "login" in profile && typeof profile.login === "string"
          ? profile.login.toLowerCase()
          : "";
      return Boolean(adminLogin && login && login === adminLogin);
    },
    async jwt({ token, profile }) {
      if (profile && "login" in profile && typeof profile.login === "string") {
        token.githubLogin = profile.login.toLowerCase();
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user && typeof token.githubLogin === "string") {
        session.user.githubLogin = token.githubLogin;
      }
      return session;
    },
  },
};

export async function isBlogAdmin(): Promise<boolean> {
  const session = await getServerSession(authOptions);
  return Boolean(
    adminLogin &&
      session?.user?.githubLogin &&
      session.user.githubLogin.toLowerCase() === adminLogin,
  );
}
