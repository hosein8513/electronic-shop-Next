import Link from "next/link";

export default function HeroBanner() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-l from-blue-700 via-blue-600 to-cyan-500 dark:from-slate-950 dark:via-[#0a1a3a] dark:to-slate-900 dark:border-b dark:border-cyan-500/20">
      {/* دایره‌های تزئینی حالت روز */}
      <span className="absolute -top-16 -left-16 w-64 h-64 rounded-full bg-white/10 blur-2xl dark:hidden"></span>
      <span className="absolute -bottom-20 -right-10 w-72 h-72 rounded-full bg-white/10 blur-2xl dark:hidden"></span>

      {/* هاله‌های نئونی حالت شب */}
      <span className="hidden dark:block absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-blue-600/25 blur-[100px]"></span>
      <span className="hidden dark:block absolute -bottom-28 left-1/4 w-96 h-96 rounded-full bg-cyan-500/20 blur-[100px]"></span>
      {/* شبکه محو پس‌زمینه در حالت شب */}
      <span
        className="hidden dark:block absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(103,232,249,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(103,232,249,0.25) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage: "radial-gradient(ellipse 80% 70% at 50% 40%, black 40%, transparent 100%)",
        }}
      ></span>

      {/* محتوا */}
      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 py-10 sm:py-14 flex flex-col lg:flex-row items-center gap-8">
        {/* متن */}
        <div className="flex-1 text-center lg:text-right">
          <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-black px-3 py-1.5 rounded-full bg-white/20 text-white backdrop-blur border border-white/30 dark:bg-cyan-400/10 dark:text-cyan-300 dark:border-cyan-400/30 dark:shadow-[0_0_18px_rgba(34,211,238,0.25)]">
            ⚡ جدیدترین‌های دیجیتال اینجاست
          </span>
          <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-black leading-[1.4] text-white drop-shadow dark:drop-shadow-[0_0_25px_rgba(34,211,238,0.45)]">
            الکترومارکت؛
            <br />
            <span className="text-blue-100 dark:text-cyan-300">خرید سریع و مطمئن</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-blue-100/90 dark:text-slate-300 leading-7 max-w-xl mx-auto lg:mx-0">
            گوشی، لپ‌تاپ و لوازم جانبی اورجینال با ضمانت اصالت کالا و ارسال سریع به سراسر کشور
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <Link
              href="/products"
              className="text-sm font-black px-6 py-3 dark:text-white rounded-2xl bg-white text-blue-700 shadow-lg hover:bg-blue-50 hover:scale-[1.02] active:scale-95 transition dark:bg-cyan-400 dark:text-slate-950 dark:hover:bg-cyan-300 dark:shadow-[0_0_25px_rgba(34,211,238,0.4)]"
            >
              مشاهده محصولات
            </Link>
            <Link
              href="/sale"
              className="group text-sm font-black px-6 py-3 rounded-2xl bg-gradient-to-l from-orange-500 to-rose-500 text-white shadow-lg shadow-orange-900/30 hover:shadow-xl hover:scale-[1.02] active:scale-95 transition dark:shadow-[0_0_25px_rgba(244,63,94,0.45)] dark:border dark:border-rose-400/40"
            >
              🍂 حراج پاییزه
              <span className="inline-block mr-1 transition group-hover:-translate-x-1">←</span>
            </Link>
          </div>

          {/* اعتمادسازی */}
          <div className="mt-6 flex items-center justify-center lg:justify-start gap-5 text-[11px] sm:text-xs font-bold text-blue-100 dark:text-slate-400">
            <span>🚀 ارسال سریع</span>
            <span className="w-1 h-1 rounded-full bg-white/40 dark:bg-slate-600"></span>
            <span>✅ ضمانت اصالت</span>
            <span className="w-1 h-1 rounded-full bg-white/40 dark:bg-slate-600"></span>
            <span>💬 پشتیبانی واقعی</span>
          </div>
        </div>

        {/* کارت شیشه‌ای سمت چپ */}
        <div className="shrink-0 w-full max-w-sm">
          <div className="relative rounded-3xl bg-white/15 backdrop-blur-md border border-white/30 p-6 text-white shadow-2xl dark:bg-white/[0.06] dark:border-cyan-400/25 dark:shadow-[0_0_40px_rgba(34,211,238,0.15)]">
            <span className="absolute -top-3 right-6 text-xs font-black px-3 py-1 rounded-full bg-gradient-to-l from-orange-500 to-rose-500 shadow-md">
              تا ٪۵۰ تخفیف
            </span>
            <p className="text-5xl text-center mt-2">🛒</p>
            <p className="text-center font-black mt-3">پیشنهادهای امروز</p>
            <p className="text-center text-xs text-blue-100 dark:text-slate-300 mt-1 leading-6">
              منتخبی از پرفروش‌ترین‌ها با قیمت ویژه
            </p>
            <Link
              href="/sale"
              className="mt-4 block text-center text-sm font-black px-4 py-2.5 rounded-xl dark:text-white bg-white text-orange-600 hover:bg-orange-50 transition dark:bg-cyan-400 dark:text-slate-950 dark:hover:bg-cyan-300"
            >
              مشاهده تخفیف‌ها
            </Link>
          </div>
        </div>
      </div>

      {/* موج پایین بنر */}
      <svg
        className="absolute bottom-0 right-0 w-full h-6 text-gray-50 dark:text-slate-950"
        viewBox="0 0 1440 40"
        preserveAspectRatio="none"
        fill="currentColor"
      >
        <path d="M0,20 C360,40 1080,0 1440,20 L1440,40 L0,40 Z" />
      </svg>
    </section>
  );
}