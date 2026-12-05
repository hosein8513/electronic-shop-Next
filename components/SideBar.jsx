"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCategories } from "@/context/CategoriesContext";

// آیکون ساده بر اساس اسم دسته
function getIcon(name = "") {
  if (name.includes("موبایل") || name.includes("گوشی")) return "📱";
  if (name.includes("لپ‌تاپ") || name.includes("لپتاپ")) return "💻";
  if (name.includes("هدفون") || name.includes("صوتی")) return "🎧";
  if (name.includes("ساعت")) return "⌚";
  if (name.includes("بازی") || name.includes("کنسول")) return "🎮";
  if (name.includes("تبلت")) return "📲";
  if (name.includes("دوربین")) return "📷";
  if (name.includes("جانبی")) return "🔌";
  return "🛍️";
}

export default function SideBar() {
  const categories = useCategories();
  const pathname = usePathname();

  return (
    <>
      {/* موبایل: چیپ‌های افقی اسکرولی */}
      <div className="lg:hidden w-full overflow-x-auto border-b border-gray-100 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 flex gap-2 sticky top-16 z-30">
        <Link
          href="/products"
          className={`shrink-0 text-xs font-bold px-4 py-2 rounded-full border transition ${
            pathname === "/products"
              ? "bg-blue-600 border-blue-600 text-white"
              : "bg-gray-50 dark:bg-slate-800 border-gray-200 dark:border-slate-700 text-gray-600 dark:text-slate-300"
          }`}
        >
          همه
        </Link>
        <Link
          href="/sale"
          className="shrink-0 text-xs font-black px-4 py-2 rounded-full bg-gradient-to-l from-orange-500 to-rose-500 text-white shadow-sm"
        >
          🍂 حراج پاییزه
        </Link>
        {categories.map((cat) => (
          <Link
            key={cat.id}
            href={cat.path}
            className={`shrink-0 text-xs font-bold px-4 py-2 rounded-full border transition ${
              pathname === cat.path
                ? "bg-blue-600 border-blue-600 text-white"
                : "bg-gray-50 dark:bg-slate-800 border-gray-200 dark:border-slate-700 text-gray-600 dark:text-slate-300"
            }`}
          >
            {cat.name}
          </Link>
        ))}
      </div>

      {/* دسکتاپ: چسبیده به راست و هدر */}
      <aside className="hidden lg:flex w-72 shrink-0 flex-col bg-white dark:bg-slate-900 border-l border-gray-100 dark:border-slate-800 sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto">
        {/* تیتر */}
        <div className="flex items-center gap-2.5 px-5 pt-6 pb-4">
          <span className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-500 text-white flex items-center justify-center shadow-md shadow-blue-200 dark:shadow-none">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </span>
          <div>
            <p className="font-black text-sm text-gray-800 dark:text-slate-100">دسته‌بندی‌ها</p>
            <p className="text-[11px] text-gray-400 dark:text-slate-500">بر اساس نیازت انتخاب کن</p>
          </div>
        </div>

        {/* لیست دسته‌ها */}
        <nav className="px-3 space-y-1">
          {categories.map((cat) => {
            const active = pathname === cat.path;
            return (
              <Link
                key={cat.id}
                href={cat.path}
                className={`group flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-bold transition ${
                  active
                    ? "bg-gradient-to-l from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-200 dark:shadow-none"
                    : "text-gray-600 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-800 hover:text-blue-700 dark:hover:text-white"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <span className={`text-base ${active ? "" : "grayscale-[0.2]"}`}>
                    {getIcon(cat.name)}
                  </span>
                  {cat.name}
                </span>
                <svg
                  className={`w-4 h-4 transition ${active ? "text-white" : "text-gray-300 dark:text-slate-600 group-hover:text-blue-400 group-hover:-translate-x-0.5"}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" d="M15 19l-7-7 7-7" />
                </svg>
              </Link>
            );
          })}
        </nav>

        {/* جداکننده */}
        <div className="mx-5 my-4 border-t border-dashed border-gray-200 dark:border-slate-700"></div>

        {/* دسترسی سریع */}
        <p className="px-5 mb-2 text-[11px] font-black text-gray-400 dark:text-slate-500">دسترسی سریع</p>
        <nav className="px-3 space-y-1 pb-3">
          <Link
            href="/products"
            className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-bold text-gray-600 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-800 hover:text-blue-700 dark:hover:text-white transition"
          >
            🗂️ همه محصولات
          </Link>
          <Link
            href="/favorites"
            className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-bold text-gray-600 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-800 hover:text-blue-700 dark:hover:text-white transition"
          >
            ❤️ علاقه‌مندی‌ها
          </Link>
          <Link
            href="/cart"
            className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-bold text-gray-600 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-800 hover:text-blue-700 dark:hover:text-white transition"
          >
            🛒 سبدخرید
          </Link>
        </nav>

        {/* کارت حراج پایین سایدبار */}
        <div className="mt-auto p-4">
          <Link
            href="/sale"
            className="group relative block overflow-hidden rounded-2xl bg-gradient-to-l from-orange-500 via-rose-500 to-pink-500 p-4 text-white shadow-lg shadow-orange-200 dark:shadow-none hover:shadow-xl transition"
          >
            <span className="absolute -top-6 -left-6 w-20 h-20 rounded-full bg-white/10 group-hover:scale-125 transition-transform duration-500"></span>
            <p className="relative text-sm font-black">🍂 حراج پاییزه</p>
            <p className="relative text-[11px] text-orange-100 mt-0.5">تا ٪۵۰ تخفیف</p>
            <span className="relative inline-flex items-center gap-1 mt-2.5 bg-white text-orange-600 text-[11px] font-black px-3 py-1.5 rounded-full">
              مشاهده
              <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" d="M15 19l-7-7 7-7" />
              </svg>
            </span>
          </Link>
        </div>
      </aside>
    </>
  );
}