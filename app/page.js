import Link from "next/link";
import HeroBanner from "@/components/HeroBanner";
import ProductCard from "@/components/Productcard";
import { getProducts } from "@/services/getProducts";
import { getCategories } from "@/services/getProducts";

export default async function Home() {
  const products = (await getProducts().catch(() => [])) || [];
  const categories = (await getCategories().catch(() => [])) || [];

  const discounted = products.filter((p) => p.discount && p.discount > 0).slice(0, 4);
  const latest = products.slice(0, 8);

  return (
    <>
      {/* بنر تمام‌عرض: می‌چسبد به هدر، سایدبار و لبه چپ */}
      <div className="-mx-4 sm:-mx-6 -mt-6">
        <HeroBanner />
      </div>

      <div className="mt-8 space-y-12">
        {/* دسته‌بندی‌ها */}
        {categories.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg sm:text-xl font-black text-gray-800 dark:text-slate-100">
                دسته‌بندی‌ها
              </h2>
              <Link
                href="/products"
                className="text-xs sm:text-sm font-bold text-blue-600 dark:text-cyan-400 hover:underline"
              >
                مشاهده همه ←
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {categories.slice(0, 8).map((cat) => (
                <Link
                  key={cat.id ?? cat.name}
                  href={cat.path || `/category/${cat.name}`}
                  className="group bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl p-4 sm:p-5 text-center shadow-sm hover:shadow-md hover:border-blue-200 dark:hover:border-cyan-500/40 hover:-translate-y-0.5 transition"
                >
                  <span className="w-11 h-11 mx-auto rounded-2xl bg-gradient-to-tr from-blue-600 to-cyan-500 text-white flex items-center justify-center text-lg font-black shadow-md shadow-blue-200 dark:shadow-none">
                    {(cat.name || "؟").charAt(0)}
                  </span>
                  <p className="mt-2.5 text-sm font-black text-gray-700 dark:text-slate-200 group-hover:text-blue-700 dark:group-hover:text-cyan-300 transition">
                    {cat.name}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* پیشنهادهای حراج */}
        {discounted.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg sm:text-xl font-black text-gray-800 dark:text-slate-100">
                🍂 پیشنهادهای حراج پاییزه
              </h2>
              <Link
                href="/sale"
                className="text-xs sm:text-sm font-bold text-orange-600 dark:text-orange-400 hover:underline"
              >
                مشاهده همه ←
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {discounted.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        )}

        {/* جدیدترین محصولات */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg sm:text-xl font-black text-gray-800 dark:text-slate-100">
              جدیدترین محصولات
            </h2>
            <Link
              href="/products"
              className="text-xs sm:text-sm font-bold text-blue-600 dark:text-cyan-400 hover:underline"
            >
              مشاهده همه ←
            </Link>
          </div>
          {latest.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800 py-14 text-center text-sm font-bold text-gray-500 dark:text-slate-400">
              هنوز محصولی ثبت نشده است.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {latest.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>

        {/* ویژگی‌ها */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { icon: "🚀", title: "ارسال سریع", text: "تحویل کوتاه به سراسر کشور" },
            { icon: "✅", title: "ضمانت اصالت", text: "کالای اورجینال با گارانتی معتبر" },
            { icon: "💬", title: "پشتیبانی واقعی", text: "پاسخ‌گویی سریع به سوالات شما" },
          ].map((f) => (
            <div
              key={f.title}
              className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl p-5 text-center shadow-sm"
            >
              <span className="text-3xl">{f.icon}</span>
              <p className="font-black text-sm text-gray-800 dark:text-slate-100 mt-2">
                {f.title}
              </p>
              <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">{f.text}</p>
            </div>
          ))}
        </section>
      </div>
    </>
  );
}