import "server-only";

import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

import {
  loginApiResponseSchema,
  loginSchema,
} from "@/features/auth/schemas/login.schema";

const SESSION_MAX_AGE_SECONDS = 7 * 24 * 60 * 60;

type StudyGateToken = {
  accessToken?: string;
  first_name?: string;
  last_name?: string;
  role?: string;
};

export const { handlers, auth, signIn, signOut } = NextAuth({
  secret: process.env.AUTH_SECRET,
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
    maxAge: SESSION_MAX_AGE_SECONDS,
  },
  providers: [
    Credentials({
      name: "Email and password",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const parsedCredentials = loginSchema.safeParse(credentials);

        if (!parsedCredentials.success) {
          return null;
        }

        const apiBaseUrl = (
          process.env.API_BASE_URL ?? process.env.NEXT_PUBLIC_API_BASE_URL
        )?.replace(/\/$/, "");

        if (!apiBaseUrl) {
          throw new Error("AUTH_API_URL_MISSING");
        }

        const response = await fetch(`${apiBaseUrl}/auth/login`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(parsedCredentials.data),
          cache: "no-store",
          signal: AbortSignal.timeout(15_000),
        });

        if (response.status === 401 || response.status === 403) {
          return null;
        }

        if (!response.ok) {
          throw new Error("AUTH_API_UNAVAILABLE");
        }

        const responseBody: unknown = await response.json().catch(() => null);
        const parsedResponse = loginApiResponseSchema.safeParse(responseBody);

        if (!parsedResponse.success) {
          throw new Error("AUTH_INVALID_API_RESPONSE");
        }

        const { access_token: accessToken, user } = parsedResponse.data;

        return {
          id: String(user.id),
          name: `${user.first_name} ${user.last_name}`,
          email: user.email,
          first_name: user.first_name,
          last_name: user.last_name,
          role: user.role,
          accessToken,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.sub = user.id;
        token.name = user.name;
        token.email = user.email;
        token.first_name = user.first_name;
        token.last_name = user.last_name;
        token.role = user.role;
        token.accessToken = user.accessToken;
      }

      return token;
    },
    async session({ session, token }) {
      const studyGateToken = token as typeof token & StudyGateToken;

      if (session.user) {
        session.user.id = studyGateToken.sub ?? "";
        session.user.first_name = studyGateToken.first_name ?? "";
        session.user.last_name = studyGateToken.last_name ?? "";
        session.user.role = studyGateToken.role;
      }

      return session;
    },
  },
});
