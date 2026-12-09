"use server";

import { cookies } from "next/headers";
import db from "@/data/db.json";

export async function loginUser(prevState, formData) {
  const email = formData.get("email")?.toString().trim();
  const password = formData.get("password")?.toString();

  if (!email || !password) {
    return { success: false, message: "ایمیل و رمز عبور را وارد کنید" };
  }

  const user = (db.users || []).find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    return { success: false, message: "ایمیل یا رمز عبور اشتباه است" };
  }

  const cookieStore = await cookies();
  cookieStore.set("session", String(user.id), {
    httpOnly: true,
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });

  return {
    success: true,
    message: "با موفقیت وارد شدید",
    user: { id: user.id, name: user.name, email: user.email },
  };
}