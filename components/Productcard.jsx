import Link from "next/link";
import Price from "./Price";
import AddToCart from "./AddToCart";

export default function ProductCard({ product }) {
  if (!product) return null;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col h-full min-w-0">
      <Link
        href={`/products/${product.id}`}
        className="block relative aspect-[4/3] bg-gray-100 dark:bg-slate-800 overflow-hidden shrink-0"
      >
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition duration-300"
        />
        {product.discount > 0 && (
          <span className="absolute top-2.5 right-2.5 text-[11px] font-black px-2.5 py-1 rounded-full bg-gradient-to-l from-orange-500 to-rose-500 text-white shadow">
            ٪{Number(product.discount).toLocaleString("fa-IR")}
          </span>
        )}
      </Link>

      <div className="p-3 sm:p-4 flex flex-col flex-1 min-w-0">
        {product.category && (
          <p className="text-[11px] font-bold text-blue-600 dark:text-cyan-400 truncate">
            {product.category}
          </p>
        )}
        <Link href={`/products/${product.id}`} className="min-w-0">
          <h3 className="text-sm font-bold text-gray-800 dark:text-slate-100 leading-6 line-clamp-2 min-h-12 mt-0.5 break-words">
            {product.title}
          </h3>
        </Link>
        <div className="mt-2">
          <Price product={product} size="sm" />
        </div>
        <div className="mt-3 pt-3 border-t border-gray-100 dark:border-slate-800 mt-auto">
          <AddToCart product={product} />
        </div>
      </div>
    </div>
  );
}