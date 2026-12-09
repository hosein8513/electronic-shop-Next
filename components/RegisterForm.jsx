"use client";

import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { reciveUserResponse } from "@/redux/user/action";
import { registerUser } from "@/actions/registerAction";

const initialState = { success: false, message: "" };

export default function RegisterForm() {
  const router = useRouter();
  const dispatch = useDispatch();
  const [state, formAction, isPending] = useActionState(registerUser, initialState);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (state.success && state.user) {
      dispatch(reciveUserResponse(state.user));
      router.push("/");
    }
  }, [state, dispatch, router]);

  return (
    <form action={formAction} className="space-y-4 sm:space-y-5 p-5 sm:p-8">
      <div className="min-w-0">
        <label className="mb-2 block text-sm font-bold text-gray-700 dark:text-slate-200">
          نام و نام خانوادگی
        </label>
        <input
          type="text"
          name="name"
          required
          autoComplete="name"
          placeholder="مثلاً علی محمدی"
          className="h-12 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
        />
      </div>

      <div className="min-w-0">
        <label className="mb-2 block text-sm font-bold text-gray-700 dark:text-slate-200">
          ایمیل
        </label>
        <input
          type="email"
          name="email"
          dir="ltr"
          required
          autoComplete="email"
          placeholder="email@example.com"
          className="h-12 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 text-left text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
        />
      </div>

      <div className="min-w-0">
        <label className="mb-2 block text-sm font-bold text-gray-700 dark:text-slate-200">
          رمز عبور
        </label>
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            dir="ltr"
            required
            autoComplete="new-password"
            placeholder="حداقل ۶ کاراکتر"
            className="h-12 w-full rounded-2xl border border-gray-200 bg-gray-50 py-0 pl-14 pr-4 text-left text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-lg px-2 py-1 text-[11px] font-black text-gray-400 transition hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-slate-700 dark:hover:text-cyan-300"
          >
            {showPassword ? "مخفی" : "نمایش"}
          </button>
        </div>
      </div>

      {state.message && (
        <div
          className={`rounded-2xl border px-4 py-3 text-xs sm:text-sm font-bold leading-6 ${
            state.success
              ? "border-green-200 bg-green-50 text-green-700 dark:border-green-500/20 dark:bg-green-500/10 dark:text-green-300"
              : "border-red-200 bg-red-50 text-red-600 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300"
          }`}
        >
          {state.message}
        </div>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-blue-600 to-cyan-500 text-sm font-black text-white shadow-lg shadow-blue-200 transition active:scale-[0.98] disabled:opacity-60 dark:shadow-none"
      >
        {isPending ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            در حال ساخت حساب...
          </>
        ) : (
          "ثبت‌نام"
        )}
      </button>
    </form>
  );
}