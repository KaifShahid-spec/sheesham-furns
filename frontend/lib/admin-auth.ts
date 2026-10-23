"use client";

import { supabase } from "./supabase-client";

const TOKEN_KEY = "sheesham-admin-token";

export async function adminLogin(
  email: string,
  password: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return { success: false, error: error.message };
    }

    if (data.session?.access_token) {
      localStorage.setItem(TOKEN_KEY, data.session.access_token);
      return { success: true };
    }

    return { success: false, error: "No session returned" };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Login failed";
    return { success: false, error: message };
  }
}

export async function adminLogout() {
  try {
    await supabase.auth.signOut();
  } catch (err) {
    console.error("Logout error:", err);
  }
  localStorage.removeItem(TOKEN_KEY);
}

export function getAdminToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function isLoggedIn(): boolean {
  return !!getAdminToken();
}