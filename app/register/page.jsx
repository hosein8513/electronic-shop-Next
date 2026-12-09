import Link from "next/link";
import RegisterForm from "@/components/RegisterForm";

export default function RegisterPage() {
  return (
    <div className="mx-auto w-full max-w-md py-6 sm:py-10">
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-xs sm:text-sm font-bold text-gray-500 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
      >
        <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        بازگشت به صفحه اصلی
      </Link>

      <div className="mt-4 overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-xl shadow-blue-100/50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
        <div className="bg-gradient-to-l from-blue-600 to-cyan-500 px-6 py-8 text-center text-white">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 text-2xl font-black backdrop-blur">
            E
          </span>
          <h1 className="mt-3 text-lg sm:text-xl font-black">ساخت حساب در الکترومارکت</h1>
          <p className="mt-1 text-xs sm:text-sm text-blue-100">فقط در چند ثانیه عضو شوید ✨</p>
        </div>

        <RegisterForm />

        <div className="px-6 pb-6 sm:px-8">
          <div className="flex items-center gap-3 text-[11px] text-gray-400 dark:text-slate-500">
            <span className="h-px flex-1 bg-gray-100 dark:bg-slate-800" />
            قبلاً ثبت‌نام کرده‌اید؟
            <span className="h-px flex-1 bg-gray-100 dark:bg-slate-800" />
          </div>
          <Link
            href="/login"
            className="mt-3 block rounded-2xl border border-blue-100 bg-blue-50/50 py-3 text-center text-sm font-black text-blue-700 transition hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-800 dark:text-cyan-300"
          >
            ورود به حساب
          </Link>
        </div>
      </div>
    </div>
  );
}