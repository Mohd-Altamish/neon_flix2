"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function login() {
  // In a real app, you'd validate credentials against Firebase Auth
  cookies().set("auth-token", "mock-user-token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24, // 1 day
    path: "/",
  });
  redirect("/dashboard");
}

export async function logout() {
  cookies().delete("auth-token");
  redirect("/login");
}
