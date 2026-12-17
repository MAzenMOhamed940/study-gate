"use server";

import { getAccessToken } from "@/lib/utlis";
import { changePasswordSchema } from "../schemas/change-password.schema";

export async function changePassword(values: unknown) {
  const parsedData = changePasswordSchema.safeParse(values);

  if (!parsedData.success) {
    return {
      success: false,
      message: "Invalid password data.",
    };
  }

  try {
    const accessToken = await getAccessToken();

    if (!accessToken) {
      return {
        success: false,
        message: "Your session has expired. Please log in again.",
      };
    }

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

    if (!apiBaseUrl) {
      throw new Error("API_BASE_URL is not configured");
    }

    const response = await fetch(`${apiBaseUrl}/auth/change-password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(parsedData.data),
      cache: "no-store",
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        message: data?.detail || data?.message || "Failed to update password.",
      };
    }

    return {
      success: true,
      message: "Your password has been updated successfully.",
    };
  } catch (error) {
    console.log("Change password error:", error);
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}
