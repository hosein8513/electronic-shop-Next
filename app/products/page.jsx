import Link from "next/link";
import { getProducts } from "@/services/getProducts";
import ProductFilters from "@/components/ProductFilters";

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="py-8">
      {/* دکمه بازگشت */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-blue-700 bg-white hover:bg-blue-50 border border-gray-200 hover:border-blue-200 rounded-full px-4 py-2 mb-4 shadow-sm transition"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        بازگشت به صفحه اصلی
      </Link>

      {/* تیتر */}
      <h1 className="text-2xl font-black text-gray-800 mb-5">همه محصولات</h1>

      {/* نوار فیلتر + مدال + گرید */}
      <ProductFilters products={products} />
    </div>
  );
}