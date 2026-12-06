import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

export const dynamic = "force-dynamic";

const dbPath = path.join(process.cwd(), "data", "db.json");

async function readDb() {
  const raw = await fs.readFile(dbPath, "utf-8");
  return JSON.parse(raw);
}

// خواندن نظرات یک محصول: /api/reviews?productId=1
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const productId = searchParams.get("productId");

    if (!productId) {
      return NextResponse.json({ reviews: [] });
    }

    const dbData = await readDb();
    const all = Array.isArray(dbData.reviews) ? dbData.reviews : [];

    const reviews = all
      .filter((r) => String(r.productId) === String(productId))
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    return NextResponse.json({ reviews });
  } catch {
    return NextResponse.json({ reviews: [] });
  }
}

// ثبت نظر جدید — فقط کاربر لاگین‌کرده
export async function POST(request) {
  try {
    const cookieStore = await cookies();
    const session = cookieStore.get("session");

    if (!session) {
      return NextResponse.json(
        { message: "برای ثبت نظر باید وارد حساب شوید" },
        { status: 401 }
      );
    }

    const { productId, rating, text } = await request.json();

    if (!productId) {
      return NextResponse.json(
        { message: "محصول مشخص نیست" },
        { status: 400 }
      );
    }

    const score = Number(rating);
    if (!score || score < 1 || score > 5) {
      return NextResponse.json(
        { message: "امتیاز باید بین ۱ تا ۵ باشد" },
        { status: 400 }
      );
    }

    if (!text?.trim() || text.trim().length < 2) {
      return NextResponse.json(
        { message: "متن نظر را بنویسید" },
        { status: 400 }
      );
    }

    const dbData = await readDb();
    const user = (dbData.users || []).find(
      (u) => String(u.id) === String(session.value)
    );

    if (!user) {
      return NextResponse.json(
        { message: "کاربر یافت نشد" },
        { status: 401 }
      );
    }

    if (!Array.isArray(dbData.reviews)) {
      dbData.reviews = [];
    }

    const newId = dbData.reviews.length
      ? Math.max(...dbData.reviews.map((r) => Number(r.id) || 0)) + 1
      : 1;

    const review = {
      id: newId,
      productId: Number(productId),
      userId: user.id,
      userName: user.name,
      rating: score,
      text: text.trim(),
      createdAt: new Date().toISOString(),
    };

    dbData.reviews.unshift(review);
    await fs.writeFile(dbPath, JSON.stringify(dbData, null, 2), "utf-8");

    return NextResponse.json({ message: "نظر ثبت شد", review });
  } catch {
    return NextResponse.json(
      { message: "خطا در ثبت نظر" },
      { status: 500 }
    );
  }
}