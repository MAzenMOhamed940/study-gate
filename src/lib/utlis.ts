import "server-only";

import { getToken } from "next-auth/jwt";
import { headers } from "next/headers";

export async function getAccessToken() {
  const headersList = await headers();
  const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

  if (!apiBaseUrl) {
    throw new Error("NEXT_PUBLIC_API_BASE_URL is not configured");
  }

  const request = new Request(apiBaseUrl, {
    headers: headersList,
  });

  const token = await getToken({
    req: request,
    secret: process.env.AUTH_SECRET,
  });

  return token?.accessToken ?? null;
}