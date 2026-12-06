"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSelector } from "react-redux";

function Stars({ value = 0, size = "w-4 h-4" }) {
  const rounded = Math.round(Number(value) || 0);
  return (
    <div dir="ltr" className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          className={`${size} ${
            i <= rounded
              ? "text-amber-400"
              : "text-gray-300 dark:text-slate-600"
          }`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M10 1.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8L10 14.9l-5.3 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
        </svg>
      ))}
    </div>
  );
}

export default function ProductReviews({ productId }) {
  const user = useSelector((state) => state.userReducer?.data);
  const isLoadingUser = Array.isArray(user);
  const isLoggedIn = !!user && !Array.isArray(user);

  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);
  const [text, setText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState(null);

  const fetchReviews = async () => {
    try {
      const res = await fetch(`/api/reviews?productId=${productId}`, {
        cache: "no-store",
      });
      const data = await res.json();
      setReviews(Array.isArray(data.reviews) ? data.reviews : []);
    } catch {
      setReviews([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (productId) fetchReviews();
  }, [productId]);

  const { average, count, dist } = useMemo(() => {
    const c = reviews.length;
    if (!c) return { average: 0, count: 0, dist: [0, 0, 0, 0, 0] };
    const sum = reviews.reduce((s, r) => s + (Number(r.rating) || 0), 0);
    const d = [5, 4, 3, 2, 1].map(
      (s) => reviews.filter((r) => Number(r.rating) === s).length
    );
    return { average: sum / c, count: c, dist: d };
  }, [reviews]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, rating, text }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage({ type: "error", text: data.message });
      } else {
        setText("");
        setRating(5);
        setMessage({ type: "success", text: "نظرتان با موفقیت ثبت شد ✅" });
        fetchReviews();
      }
    } catch {
      setMessage({ type: "error", text: "خطا در ارتباط با سرور" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mt-10">
      <h2 className="text-lg sm:text-xl font-black text-gray-800 dark:text-slate-100 mb-4">
        💬 نظرات کاربران
      </h2>

      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-sm overflow-hidden">
        {/* خلاصه امتیاز */}
        <div className="p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-6 items-center border-b border-gray-100 dark:border-slate-800">
          <div className="text-center">
            {loading ? (
              <div className="w-20 h-20 mx-auto rounded-2xl bg-gray-100 dark:bg-slate-800 animate-pulse"></div>
            ) : (
              <>
                <p className="text-4xl font-black text-gray-800 dark:text-slate-100">
                  {count > 0
                    ? Number(average.toFixed(1)).toLocaleString("fa-IR")
                    : "—"}
                </p>
                <div className="mt-2 flex justify-center">
                  <Stars value={average} size="w-5 h-5" />
                </div>
                <p className="text-xs font-bold text-gray-400 dark:text-slate-500 mt-2">
                  {count.toLocaleString("fa-IR")} نظر
                </p>
              </>
            )}
          </div>

          {/* توزیع ستاره‌ها */}
          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map((star, idx) => {
              const n = dist[idx] || 0;
              const pct = count > 0 ? Math.round((n / count) * 100) : 0;
              return (
                <div key={star} className="flex items-center gap-2">
                  <span className="text-xs font-black text-gray-500 dark:text-slate-400 w-8 shrink-0">
                    {star.toLocaleString("fa-IR")} ★
                  </span>
                  <div className="flex-1 h-2 rounded-full bg-gray-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-l from-amber-400 to-orange-400 transition-all"
                      style={{ width: `${pct}%` }}
                    ></div>
                  </div>
                  <span className="text-xs font-bold text-gray-400 dark:text-slate-500 w-10 text-left shrink-0">
                    {n.toLocaleString("fa-IR")}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* لیست نظرها */}
        <div className="p-6 sm:p-8 space-y-4">
          {loading ? (
            <div className="space-y-3">
              {[1, 2].map((i) => (
                <div
                  key={i}
                  className="rounded-2xl bg-gray-50 dark:bg-slate-800/50 p-4 animate-pulse"
                >
                  <div className="h-3 w-32 rounded bg-gray-200 dark:bg-slate-700"></div>
                  <div className="h-3 w-full rounded bg-gray-200 dark:bg-slate-700 mt-3"></div>
                </div>
              ))}
            </div>
          ) : reviews.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-5xl mb-3">💭</p>
              <p className="text-sm font-bold text-gray-500 dark:text-slate-400">
                هنوز نظری برای این محصول ثبت نشده — اولین نفر باشید
              </p>
            </div>
          ) : (
            reviews.map((r) => (
              <div
                key={r.id}
                className="rounded-2xl bg-gray-50 dark:bg-slate-800/50 border border-gray-100 dark:border-slate-800 p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="shrink-0 w-9 h-9 rounded-full bg-gradient-to-tr from-blue-600 to-cyan-500 text-white flex items-center justify-center text-sm font-black">
                      {(r.userName || "؟").charAt(0)}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-black text-gray-800 dark:text-slate-100 truncate">
                        {r.userName}
                      </p>
                      <p className="text-[11px] text-gray-400 dark:text-slate-500">
                        {r.createdAt
                          ? new Date(r.createdAt).toLocaleDateString("fa-IR")
                          : ""}
                      </p>
                    </div>
                  </div>
                  <Stars value={r.rating} />
                </div>
                <p className="text-sm text-gray-600 dark:text-slate-300 leading-7 mt-3">
                  {r.text}
                </p>
              </div>
            ))
          )}
        </div>

        {/* فرم ثبت نظر */}
        <div className="p-6 sm:p-8 pt-0">
          {isLoadingUser ? null : !isLoggedIn ? (
            <Link
              href="/login"
              className="block text-center rounded-2xl border-2 border-dashed border-gray-200 dark:border-slate-700 text-sm font-bold text-gray-500 dark:text-slate-400 hover:border-blue-300 hover:text-blue-600 dark:hover:text-cyan-300 px-4 py-5 transition"
            >
              برای ثبت نظر ابتدا وارد حساب شوید ← ورود
            </Link>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-gray-100 dark:border-slate-800 bg-gray-50/60 dark:bg-slate-800/30 p-4 sm:p-5 space-y-4"
            >
              <p className="text-sm font-black text-gray-700 dark:text-slate-200">
                نظر شما
              </p>

              {/* انتخاب ستاره */}
              <div className="flex items-center gap-2">
                <div dir="ltr" className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setRating(s)}
                      onMouseEnter={() => setHover(s)}
                      onMouseLeave={() => setHover(0)}
                      aria-label={`${s} ستاره`}
                      className="transition hover:scale-110 active:scale-95"
                    >
                      <svg
                        className={`w-7 h-7 ${
                          s <= (hover || rating)
                            ? "text-amber-400"
                            : "text-gray-300 dark:text-slate-600"
                        }`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M10 1.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8L10 14.9l-5.3 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
                      </svg>
                    </button>
                  ))}
                </div>
                <span className="text-xs font-bold text-gray-500 dark:text-slate-400">
                  {rating.toLocaleString("fa-IR")} از ۵
                </span>
              </div>

              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={4}
                placeholder="تجربه‌تان از این محصول را بنویسید..."
                className="w-full p-4 rounded-2xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 outline-none text-sm text-gray-800 dark:text-slate-100 resize-none focus:border-blue-400 focus:ring-4 focus:ring-blue-100 dark:focus:ring-cyan-500/10 transition"
              />

              {message && (
                <div
                  className={`rounded-2xl px-4 py-3 text-sm font-bold ${
                    message.type === "success"
                      ? "bg-green-50 dark:bg-green-500/10 text-green-700 dark:text-green-300 border border-green-200 dark:border-green-500/20"
                      : "bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-300 border border-red-200 dark:border-red-500/20"
                  }`}
                >
                  {message.text}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto h-12 px-8 rounded-2xl bg-gradient-to-l from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 disabled:opacity-60 text-white font-black text-sm shadow-lg shadow-blue-200 dark:shadow-none transition active:scale-[0.98] flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin"></span>
                    در حال ثبت...
                  </>
                ) : (
                  "ثبت نظر"
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}