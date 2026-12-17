import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface User {
    accessToken: string;
    first_name: string;
    last_name: string;
    role?: string;
  }

  interface Session {
    accessToken?: string;
    user: {
      id: string;
      first_name: string;
      last_name: string;
      role?: string;
    } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    accessToken?: string;
    first_name?: string;
    last_name?: string;
    role?: string;
  }
}
