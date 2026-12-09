import Link from "next/link";
import LoginForm from "@/components/LoginForm";

export default function LoginPage() {
  return (
    <div className="mx-auto w-full max-w-5xl py-6 sm:py-10">
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-xs sm:text-sm font-bold text-gray-500 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
      >
        <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        بازگشت به صفحه اصلی
      </Link>

      <div className="mt-4 grid overflow-hidden rounded-[1.75rem] border border-gray-100 bg-white shadow-2xl shadow-blue-100/60 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none lg:grid-cols-2">
        {/* فرم ورود */}
        <div className="order-2 p-5 sm:p-8 lg:order-1 lg:p-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1.5 text-[11px] font-black text-blue-700 dark:bg-cyan-500/10 dark:text-cyan-300">
            👋 خوش برگشتید
          </span>
          <h1 className="mt-3 text-xl sm:text-2xl font-black text-gray-800 dark:text-slate-100">
            ورود به الکترومارکت
          </h1>
          <p className="mt-1.5 text-xs sm:text-sm leading-6 text-gray-500 dark:text-slate-400">
            برای پیگیری سفارش‌ها، سبد خرید و ثبت نظر وارد شوید
          </p>

          <div className="mt-6">
            <LoginForm />
          </div>

          <div className="mt-6 rounded-2xl border-2 border-dashed border-blue-200 bg-blue-50/60 p-4 text-center dark:border-slate-700 dark:bg-slate-800/50">
            <p className="text-sm font-black text-gray-700 dark:text-slate-200">
              حساب ندارید؟
            </p>
            <p className="mt-1 text-xs leading-6 text-gray-500 dark:text-slate-400">
              فقط در چند ثانیه یک حساب بسازید و از تخفیف‌های اعضا استفاده کنید
            </p>
            <Link
              href="/register"
              className="mt-3 block rounded-2xl bg-gradient-to-l from-blue-600 to-cyan-500 py-3 text-sm font-black text-white shadow-lg shadow-blue-200 transition hover:from-blue-700 hover:to-cyan-600 active:scale-[0.98] dark:shadow-none"
            >
              ساخت حساب جدید ✨
            </Link>
          </div>
        </div>

        {/* پنل برندینگ */}
        <div className="relative order-1 overflow-hidden bg-gradient-to-bl from-blue-700 via-blue-600 to-cyan-500 p-6 text-white sm:p-8 lg:order-2 lg:p-10">
          <span className="absolute -top-16 -left-16 h-56 w-56 rounded-full bg-white/10 blur-2xl"></span>
          <span className="absolute -bottom-20 -right-10 h-64 w-64 rounded-full bg-white/10 blur-2xl"></span>
          <span
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: "radial-gradient(rgba(255,255,255,0.35) 1px, transparent 1px)",
              backgroundSize: "22px 22px",
            }}
          ></span>

          <div className="relative">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 text-2xl font-black backdrop-blur">
                E
              </span>
              <div>
                <p className="text-lg font-black">الکترومارکت</p>
                <p className="text-xs text-blue-100">فروشگاه آنلاین لوازم الکترونیکی</p>
              </div>
            </div>

            <h2 className="mt-6 text-xl sm:text-2xl font-black leading-9">
              خرید سریع، مطمئن
              <br />
              و به‌صرفه 🛒
            </h2>
            <p className="mt-2 text-xs sm:text-sm leading-7 text-blue-100">
              با یک حساب، سبد خریدت همه‌جا همراهت است؛ در موبایل، لپ‌تاپ و وب.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                { icon: "✅", text: "ضمانت اصالت کالا با گارانتی معتبر" },
                { icon: "🚀", text: "ارسال سریع به سراسر کشور" },
                { icon: "🎧", text: "پشتیبانی واقعی و پاسخ‌گو" },
              ].map((f) => (
                <li
                  key={f.text}
                  className="flex items-center gap-2.5 rounded-2xl bg-white/15 px-4 py-3 text-xs sm:text-sm font-bold backdrop-blur"
                >
                  <span className="text-base">{f.icon}</span>
                  {f.text}
                </li>
              ))}
            </ul>

            <div className="mt-6 rounded-2xl bg-white p-4 text-gray-800">
              <div className="flex items-center justify-between">
                <p className="text-sm font-black">🍂 حراج پاییزه</p>
                <span className="rounded-full bg-gradient-to-l from-orange-500 to-rose-500 px-3 py-1 text-[11px] font-black text-white">
                  تا ٪۵۰
                </span>
              </div>
              <p className="mt-1 text-xs text-gray-500">ویژه‌ی اعضای الکترومارکت</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}