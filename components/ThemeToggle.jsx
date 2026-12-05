"use client";

import { useTheme } from "./ThemeProvider";

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      title={isDark ? "حالت روز" : "حالت شب"}
      aria-label={isDark ? "روشن کردن حالت روز" : "روشن کردن حالت شب"}
      className="group shrink-0 w-10 h-10 rounded-xl flex items-center justify-center border cursor-pointer transition-all duration-200 active:scale-95 bg-slate-100 border-slate-200 text-slate-600 hover:bg-blue-50 hover:border-blue-400 hover:text-blue-600 hover:shadow-md hover:shadow-blue-200 dark:bg-slate-800 dark:border-slate-700 dark:text-yellow-400 dark:hover:bg-slate-600 dark:hover:border-yellow-400 dark:hover:text-yellow-300 dark:hover:shadow-[0_0_14px_rgba(250,204,21,0.35)]"
    >
      {isDark ? (
        // خورشید توپر در حالت شب
        <svg className="w-5 h-5 transition-transform duration-300 group-hover:rotate-90 group-hover:scale-110" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.758 17.303a.75.75 0 00-1.061-1.06l-1.591 1.59a.75.75 0 001.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.166 7.106a.75.75 0 001.06 1.06l1.591-1.591a.75.75 0 00-1.061-1.06l-1.59 1.591z" />
        </svg>
      ) : (
        // ماه توپر در حالت روز
        <svg className="w-5 h-5 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" fill="currentColor" viewBox="0 0 24 24">
          <path d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0012 21.75a9.753 9.753 0 009.752-6.748z" />
        </svg>
      )}
    </button>
  );
}