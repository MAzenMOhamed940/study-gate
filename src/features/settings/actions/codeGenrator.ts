"use server"
import { getAccessToken } from "@/lib/utlis";

export async function generateCode() {
const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
if (!apiBaseUrl) {
  throw new Error("NEXT_PUBLIC_API_BASE_URL is not configured");    
}
const token = await getAccessToken();
const response = await fetch(`${apiBaseUrl}/linking/generate-code`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  },
})
const data = await response.json();

return data;
}