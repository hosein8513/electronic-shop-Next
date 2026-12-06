"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { reciveUserResponse } from "@/redux/user/action";
import ThemeToggle from "./ThemeToggle";
import { searchProducts } from "@/services/getProducts";

export default function Header() {
  const router = useRouter();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.userReducer?.data);
  const cartItems = useSelector((state) => state.cartReducer?.items) || [];
  const isLoggedIn = !!user && !Array.isArray(user);

  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const desktopSearchRef = useRef(null);
  const mobileSearchRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch("/api/me", { cache: "no-store" });
        const data = await res.json();
        dispatch(reciveUserResponse(data.user || null));
      } catch {}
    };
    if (Array.isArray(user)) fetchUser();
  }, [user, dispatch]);

  useEffect(() => {
    if (query.trim().length < 2) {
      setResults([]);
      return;
    }
    const t = setTimeout(async () => {
      try {
        const r = await searchProducts(query.trim());
        setResults((r || []).slice(0, 6));
        setShowResults(true);
      } catch {}
    }, 300);
    return () => clearTimeout(t);
  }, [query]);

  // بستن منو و نتایج جست‌وجو با کلیک بیرون — با ref جدا
  useEffect(() => {
    const onDown = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
      const inDesktop =
        desktopSearchRef.current &&
        desktopSearchRef.current.contains(e.target);
      const inMobile =
        mobileSearchRef.current && mobileSearchRef.current.contains(e.target);
      if (!inDesktop && !inMobile) {
        setShowResults(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
    };
  }, []);

  const handleLogout = async () => {
    try {
      await fetch("/api/logout", { method: "POST" });
    } catch {}
    dispatch(reciveUserResponse(null));
    setMenuOpen(false);
    router.push("/");
  };

  return (
    <header className="sticky top-0 z-40 bg-white dark:bg-slate-900 border-b border-gray-100 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4">
        {/* ردیف اصلی */}
        <div className="h-16 flex items-center justify-between gap-2 sm:gap-3">
          {/* لوگو */}
          <Link href="/" className="flex items-center gap-2 shrink-0 min-w-0">
            <span className="shrink-0 w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-500 text-white flex items-center justify-center font-black">
              E
            </span>
            <span className="font-extrabold text-base sm:text-lg truncate max-w-[110px] min-[400px]:max-w-none text-gray-800 dark:text-slate-100">
              الکترومارکت
            </span>
          </Link>

          {/* جست‌وجو دسکتاپ */}
          <div ref={desktopSearchRef} className="hidden md:flex flex-1 max-w-md relative">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => query.trim().length >= 2 && setShowResults(true)}
              placeholder="جست‌وجوی محصول..."
              className="w-full h-11 px-4 rounded-xl bg-gray-50 border border-gray-200 outline-none text-sm focus:bg-white focus:border-blue-400 focus:ring-4 focus:ring-blue-100 transition dark:bg-slate-800 dark:border-slate-700"
            />
            {showResults && results.length > 0 && (
              <div className="absolute top-12 inset-x-0 bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-2xl shadow-xl overflow-hidden z-50">
                {results.map((p) => (
                  <Link
                    key={p.id}
                    href={`/products/${p.id}`}
                    onClick={() => setShowResults(false)}
                    className="flex items-center gap-3 px-4 py-2.5 hover:bg-blue-50 dark:hover:bg-slate-700 transition"
                  >
                    <span className="text-sm font-bold text-gray-700 dark:text-slate-200 truncate">
                      {p.title}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* اکشن‌ها */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <ThemeToggle />
            <Link
              href="/cart"
              className="relative shrink-0 w-10 h-10 rounded-xl flex items-center justify-center border bg-slate-100 border-slate-200 text-slate-600 hover:border-blue-300 hover:text-blue-600 transition dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300"
              aria-label="سبد خرید"
            >
              🛒
              {cartItems.length > 0 && (
                <span className="absolute -top-1.5 -left-1.5 min-w-5 h-5 px-1 rounded-full bg-rose-500 text-white text-[11px] font-black flex items-center justify-center">
                  {cartItems.length.toLocaleString("fa-IR")}
                </span>
              )}
            </Link>

            {!isLoggedIn && !Array.isArray(user) ? (
              <Link
                href="/login"
                className="h-10 px-3 sm:px-5 rounded-xl bg-gradient-to-l from-blue-600 to-cyan-500 text-white text-xs sm:text-sm font-black flex items-center shadow-md shadow-blue-200 dark:shadow-none whitespace-nowrap"
              >
                ورود
              </Link>
            ) : (
              <div ref={menuRef} className="relative">
                <button
                  type="button"
                  onClick={() => setMenuOpen((prev) => !prev)}
                  className="flex items-center gap-2 h-10 px-2.5 sm:px-3 rounded-xl border transition active:scale-95 bg-slate-100 border-slate-200 text-slate-700 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100 max-w-[130px] sm:max-w-[180px]"
                >
                  <span className="shrink-0 w-7 h-7 rounded-full bg-gradient-to-tr from-blue-600 to-cyan-500 text-white flex items-center justify-center text-sm font-black">
                    {isLoggedIn ? (user.name || "؟").charAt(0) : "؟"}
                  </span>
                  <span className="text-xs sm:text-sm font-bold truncate">
                    {isLoggedIn ? user.name : "..."}
                  </span>
                </button>
                {menuOpen && isLoggedIn && (
                  <div className="absolute left-0 top-12 w-44 bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-2xl shadow-xl overflow-hidden z-50">
                    <Link
                      href="/favorites"
                      onClick={() => setMenuOpen(false)}
                      className="block px-4 py-2.5 text-sm font-bold text-gray-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-slate-700"
                    >
                    ❤️ علاقه مندی ها
                    </Link>
                    <Link
                      href="/cart"
                      onClick={() => setMenuOpen(false)}
                      className="block px-4 py-2.5 text-sm font-bold text-gray-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-slate-700"
                    >
                    🛒 سبد خرید
                    </Link>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full text-right px-4 py-2.5 text-sm font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
                    >
                      خروج
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* جست‌وجو موبایل — ردیف دوم */}
        <div ref={mobileSearchRef} className="md:hidden pb-3 relative">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => query.trim().length >= 2 && setShowResults(true)}
            placeholder="جست‌وجوی محصول..."
            className="w-full h-11 px-4 rounded-xl bg-gray-50 border border-gray-200 outline-none text-sm focus:bg-white focus:border-blue-400 transition dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100"
          />
          {showResults && results.length > 0 && (
            <div className="absolute top-12 inset-x-0 z-50 bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-2xl shadow-xl overflow-hidden">
              {results.map((p) => (
                <Link
                  key={p.id}
                  href={`/products/${p.id}`}
                  onClick={() => setShowResults(false)}
                  className="block px-4 py-2.5 text-sm font-bold text-gray-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-slate-700 truncate"
                >
                  {p.title}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}