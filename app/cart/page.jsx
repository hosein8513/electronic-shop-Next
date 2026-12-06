"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { reciveUserResponse } from "@/redux/user/action";
import Price from "@/components/Price";

function getFinalPrice(p) {
  if (p.discount && p.discount > 0) {
    return Math.round(p.price * (1 - p.discount / 100));
  }
  return p.price;
}

export default function CartPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.userReducer?.data);
  const cartItems = useSelector((state) => state.cartReducer?.items) || [];
  const [ready, setReady] = useState(false);

  // مشخص شدن وضعیت کاربر — [] یعنی هنوز /api/me جواب نداده
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch("/api/me", { cache: "no-store" });
        const data = await res.json();
        dispatch(reciveUserResponse(data.user || null));
      } catch {
        dispatch(reciveUserResponse(null));
      }
    };

    if (Array.isArray(user)) {
      fetchUser();
    } else {
      setReady(true);
    }
  }, [user, dispatch]);

  // گارد لاگین — دقیقاً مثل صفحه علاقه‌مندی‌ها
  useEffect(() => {
    if (ready && !user) {
      router.push("/login");
    }
  }, [ready, user, router]);

  const total = useMemo(() => {
    return cartItems.reduce((sum, item) => {
      const qty = item.qty || item.count || 1;
      return sum + getFinalPrice(item) * qty;
    }, 0);
  }, [cartItems]);

  const handleRemove = (id) => {
    dispatch({ type: "REMOVE_FROM_CART", payload: id, id });
    try {
      const updated = cartItems.filter(
        (item) => String(item.id) !== String(id)
      );
      localStorage.setItem("cart", JSON.stringify(updated));
    } catch {}
  };

  const handleClear = () => {
    dispatch({ type: "SET_CART", payload: [] });
    try {
      localStorage.setItem("cart", "[]");
    } catch {}
  };

  const handleCheckout = () => {
    alert("درگاه پرداخت به‌زودی وصل می‌شود 🚀");
  };

  if (!ready || !user) return null;

  return (
    <div className="py-8 max-w-3xl mx-auto pb-32">
      {/* دکمه بازگشت */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-blue-700 bg-white hover:bg-blue-50 border border-gray-200 hover:border-blue-200 rounded-full px-4 py-2 mb-6 shadow-sm transition dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        بازگشت به صفحه اصلی
      </Link>

      {/* تیتر */}
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-2xl font-black text-gray-800 dark:text-slate-100">
          🛒 سبد خرید
        </h1>
        {cartItems.length > 0 && (
          <button
            type="button"
            onClick={handleClear}
            className="text-xs font-black text-red-500 hover:text-red-600 transition"
          >
            حذف همه
          </button>
        )}
      </div>

      {cartItems.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-sm py-20 flex flex-col items-center text-center">
          <p className="text-6xl mb-4">🛒</p>
          <p className="text-lg font-bold text-gray-700 dark:text-slate-200">
            سبد خرید شما خالی است
          </p>
          <Link
            href="/products"
            className="mt-5 text-sm font-black text-white bg-gradient-to-l from-blue-600 to-cyan-500 rounded-xl px-6 py-2.5 shadow transition active:scale-95"
          >
            مشاهده محصولات
          </Link>
        </div>
      ) : (
        <>
          {/* لیست اقلام */}
          <div className="space-y-3">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm p-3 sm:p-4 flex items-center gap-3 sm:gap-4"
              >
                {/* عکس */}
                <Link
                  href={`/products/${item.id}`}
                  className="shrink-0 w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-gray-100 dark:bg-slate-800"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </Link>

                {/* جزئیات */}
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] font-bold text-blue-600 dark:text-cyan-400">
                    {item.category}
                  </p>
                  <Link href={`/products/${item.id}`}>
                    <h3 className="text-sm font-bold text-gray-800 dark:text-slate-100 line-clamp-1 hover:text-blue-700 transition">
                      {item.title}
                    </h3>
                  </Link>
                  <div className="mt-1.5">
                    <Price product={item} size="sm" />
                  </div>
                </div>

                {/* حذف */}
                <button
                  type="button"
                  onClick={() => handleRemove(item.id)}
                  title="حذف از سبد"
                  className="shrink-0 w-9 h-9 rounded-xl flex items-center justify-center bg-red-50 text-red-500 hover:bg-red-100 transition dark:bg-red-500/10 dark:hover:bg-red-500/20"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            ))}
          </div>

          {/* نوار ثابت پایین */}
          <div className="fixed bottom-0 inset-x-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-t border-gray-100 dark:border-slate-800 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
            <div className="max-w-3xl mx-auto px-4 py-3.5 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-gray-400 dark:text-slate-500">
                  {cartItems.length.toLocaleString("fa-IR")} کالا
                </p>
                <p className="text-lg font-black text-blue-700 dark:text-cyan-300">
                  {total.toLocaleString("fa-IR")}
                  <span className="text-xs font-bold text-gray-500 dark:text-slate-400 mr-1">
                    تومان
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={handleCheckout}
                className="flex-1 sm:flex-none text-sm font-black text-white bg-gradient-to-l from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 rounded-2xl px-8 py-3.5 shadow-lg shadow-blue-200 dark:shadow-none transition active:scale-[0.98]"
              >
                ادامه و پرداخت
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}