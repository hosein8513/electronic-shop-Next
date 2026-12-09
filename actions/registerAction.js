"use server";

import { cookies } from "next/headers";
import { promises as fs } from "fs";
import path from "path";

const dbPath = path.join(process.cwd(), "data", "db.json");

export async function registerUser(prevState, formData) {
  const name = formData.get("name")?.toString().trim();
  const email = formData.get("email")?.toString().trim();
  const password = formData.get("password")?.toString();

  if (!name || name.length < 2) {
    return { success: false, message: "نام را کامل وارد کنید" };
  }

  if (!email || !/\S+@\S+\.\S+/.test(email)) {
    return { success: false, message: "ایمیل معتبر وارد کنید" };
  }

  if (!password || password.length < 6) {
    return { success: false, message: "رمز عبور باید حداقل ۶ کاراکتر باشد" };
  }

  try {
    const raw = await fs.readFile(dbPath, "utf-8");
    const dbData = JSON.parse(raw);
    if (!Array.isArray(dbData.users)) {
      dbData.users = [];
    }

    const exists = dbData.users.some(
      (u) => u.email?.toLowerCase() === email.toLowerCase()
    );

    if (exists) {
      return { success: false, message: "این ایمیل قبلاً ثبت شده است" };
    }

    const newId = dbData.users.length
      ? Math.max(...dbData.users.map((u) => Number(u.id) || 0)) + 1
      : 1;

    const newUser = { id: newId, name, email, password };
    dbData.users.push(newUser);
    await fs.writeFile(dbPath, JSON.stringify(dbData, null, 2), "utf-8");

    const cookieStore = await cookies();
    cookieStore.set("session", String(newUser.id), {
      httpOnly: true,
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });

    return {
      success: true,
      message: "حساب شما ساخته شد",
      user: { id: newUser.id, name: newUser.name, email: newUser.email },
    };
  } catch {
    return { success: false, message: "خطا در ثبت‌نام، دوباره تلاش کنید" };
  }
}