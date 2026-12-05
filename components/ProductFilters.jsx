"use client";

import { useEffect, useMemo, useState } from "react";
import ProductCard from "@/components/Productcard";

function getFinalPrice(p) {
  if (p.discount && p.discount > 0) {
    return Math.round(p.price * (1 - p.discount / 100));
  }
  return p.price;
}

const emptyFilters = { minPrice: "", maxPrice: "", brands: [], categories: [] };

export default function ProductFilters({ products = [] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [applied, setApplied] = useState(emptyFilters);
  const [temp, setTemp] = useState(emptyFilters);

  const allBrands = useMemo(
    () => [...new Set(products.map((p) => p.brand).filter(Boolean))],
    [products]
  );
  const allCategories = useMemo(
    () => [...new Set(products.map((p) => p.category).filter(Boolean))],
    [products]
  );

  const finals = useMemo(() => products.map(getFinalPrice), [products]);
  const minBound = finals.length ? Math.min(...finals) : 0;
  const maxBound = finals.length ? Math.max(...finals) : 0;

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  const openModal = () => {
    setTemp(applied);
    setIsOpen(true);
  };

  const toggleInList = (list, value) =>
    list.includes(value) ? list.filter((v) => v !== value) : [...list, value];

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const final = getFinalPrice(p);
      if (temp && false) return true;
      if (applied.minPrice !== "" && final < Number(applied.minPrice)) return false;
      if (applied.maxPrice !== "" && final > Number(applied.maxPrice)) return false;
      if (applied.brands.length > 0 && !applied.brands.includes(p.brand)) return false;
      if (applied.categories.length > 0 && !applied.categories.includes(p.category))
        return false;
      return true;
    });
  }, [products, applied]);

  const activeCount =
    (applied.minPrice !== "" ? 1 : 0) +
    (applied.maxPrice !== "" ? 1 : 0) +
    applied.brands.length +
    applied.categories.length;

  const applyFilters = () => {
    setApplied(temp);
    setIsOpen(false);
  };

  const clearAll = () => {
    setTemp(emptyFilters);
    setApplied(emptyFilters);
    setIsOpen(false);
  };

  const removeBrand = (b) =>
    setApplied((prev) => ({ ...prev, brands: prev.brands.filter((x) => x !== b) }));
  const removeCategory = (c) =>
    setApplied((prev) => ({
      ...prev,
      categories: prev.categories.filter((x) => x !== c),
    }));
  const clearPrice = () =>
    setApplied((prev) => ({ ...prev, minPrice: "", maxPrice: "" }));

  return (
    <>
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-3 sm:p-4 flex items-center justify-between gap-3 mb-4">
        <button
          type="button"
          onClick={openModal}
          className="relative inline-flex items-center gap-2 bg-gradient-to-l from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white text-sm font-black px-5 py-2.5 rounded-xl shadow-md shadow-blue-200 transition active:scale-95"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
          </svg>
          فیلترها
          {activeCount > 0 && (
            <span className="absolute -top-2 -left-2 min-w-6 h-6 px-1.5 rounded-full bg-orange-500 text-white text-xs font-black flex items-center justify-center shadow">
              {activeCount.toLocaleString("fa-IR")}
            </span>
          )}
        </button>

        <p className="text-xs sm:text-sm text-gray-500 font-bold">
          {filtered.length.toLocaleString("fa-IR")} محصول
          {activeCount > 0 && (
            <button
              type="button"
              onClick={() => setApplied(emptyFilters)}
              className="mr-2 text-red-500 hover:text-red-600 font-black"
            >
              حذف همه
            </button>
          )}
        </p>
      </div>

      {activeCount > 0 && (
        <div className="flex flex-wrap gap-2 mb-5">
          {(applied.minPrice !== "" || applied.maxPrice !== "") && (
            <button
              type="button"
              onClick={clearPrice}
              className="inline-flex items-center gap-1.5 bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold px-3 py-1.5 rounded-full hover:bg-blue-100 transition"
            >
              💰{" "}
              {applied.minPrice !== ""
                ? Number(applied.minPrice).toLocaleString("fa-IR")
                : "۰"}{" "}
              تا{" "}
              {applied.maxPrice !== ""
                ? Number(applied.maxPrice).toLocaleString("fa-IR")
                : "∞"}{" "}
              تومان ✕
            </button>
          )}
          {applied.brands.map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => removeBrand(b)}
              className="inline-flex items-center gap-1.5 bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold px-3 py-1.5 rounded-full hover:bg-blue-100 transition"
            >
              {b} ✕
            </button>
          ))}
          {applied.categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => removeCategory(c)}
              className="inline-flex items-center gap-1.5 bg-cyan-50 border border-cyan-200 text-cyan-700 text-xs font-bold px-3 py-1.5 rounded-full hover:bg-cyan-100 transition"
            >
              {c} ✕
            </button>
          ))}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm py-20 flex flex-col items-center text-center">
          <p className="text-6xl mb-4">🔍</p>
          <p className="text-lg font-bold text-gray-700">محصولی با این فیلترها پیدا نشد</p>
          <button
            type="button"
            onClick={() => setApplied(emptyFilters)}
            className="mt-4 text-sm font-black text-white bg-gradient-to-l from-blue-600 to-cyan-500 rounded-xl px-6 py-2.5 shadow transition active:scale-95"
          >
            حذف فیلترها
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
            onClick={() => setIsOpen(false)}
          ></div>

          <div className="relative w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl max-h-[92vh] flex flex-col overflow-hidden animate-[slideUp_0.25s_ease-out]">
            <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-gray-100 bg-gradient-to-l from-blue-600 to-cyan-500 text-white">
              <p className="font-black text-base">فیلتر محصولات</p>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-lg font-black transition"
                aria-label="بستن"
              >
                ✕
              </button>
            </div>

            <div className="overflow-y-auto p-5 sm:p-6 space-y-7">
              <section>
                <h3 className="font-black text-sm text-gray-800 mb-1">💰 محدوده قیمت (تومان)</h3>
                <p className="text-xs text-gray-400 mb-3">
                  قیمت‌ها با تخفیف حساب می‌شن — از{" "}
                  {minBound.toLocaleString("fa-IR")} تا {maxBound.toLocaleString("fa-IR")}
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1.5">از قیمت</label>
                    <input
                      type="number"
                      min={0}
                      dir="ltr"
                      value={temp.minPrice}
                      onChange={(e) => setTemp({ ...temp, minPrice: e.target.value })}
                      placeholder={minBound.toLocaleString("en-US")}
                      className="w-full h-11 px-3 rounded-xl bg-gray-50 border border-gray-200 outline-none text-sm text-left focus:bg-white focus:border-blue-400 focus:ring-4 focus:ring-blue-100 transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1.5">تا قیمت</label>
                    <input
                      type="number"
                      min={0}
                      dir="ltr"
                      value={temp.maxPrice}
                      onChange={(e) => setTemp({ ...temp, maxPrice: e.target.value })}
                      placeholder={maxBound.toLocaleString("en-US")}
                      className="w-full h-11 px-3 rounded-xl bg-gray-50 border border-gray-200 outline-none text-sm text-left focus:bg-white focus:border-blue-400 focus:ring-4 focus:ring-blue-100 transition"
                    />
                  </div>
                </div>
                {/* اسلایدر سقف قیمت */}
                {maxBound > 0 && (
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-xs font-bold text-gray-500 mb-1.5">
                      <span>سقف قیمت</span>
                      <span className="text-blue-700">
                        {(temp.maxPrice !== "" ? Number(temp.maxPrice) : maxBound).toLocaleString("fa-IR")} تومان
                      </span>
                    </div>
                    <input
                      type="range"
                      min={minBound}
                      max={maxBound}
                      step={100000}
                      dir="ltr"
                      value={temp.maxPrice !== "" ? Number(temp.maxPrice) : maxBound}
                      onChange={(e) => setTemp({ ...temp, maxPrice: e.target.value })}
                      className="w-full accent-blue-600"
                    />
                  </div>
                )}
              </section>

              {/* برند */}
              <section>
                <h3 className="font-black text-sm text-gray-800 mb-3">🏷️ برند</h3>
                {allBrands.length === 0 ? (
                  <p className="text-xs text-gray-400 bg-gray-50 border border-dashed border-gray-200 rounded-xl p-3 leading-6">
                    هنوز برای محصولات برند ثبت نشده. توی <code dir="ltr">db.json</code> به هر
                    محصول یه فیلد <code dir="ltr">"brand": "سامسونگ"</code> اضافه کن تا این‌جا
                    لیست بشه.
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {allBrands.map((brand) => {
                      const checked = temp.brands.includes(brand);
                      return (
                        <label
                          key={brand}
                          className={`cursor-pointer inline-flex items-center gap-2 text-sm font-bold px-4 py-2.5 rounded-xl border transition ${
                            checked
                              ? "bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-200"
                              : "bg-gray-50 border-gray-200 text-gray-600 hover:border-blue-300 hover:bg-blue-50"
                          }`}
                        >
                          <input
                            type="checkbox"
                            className="hidden"
                            checked={checked}
                            onChange={() =>
                              setTemp({ ...temp, brands: toggleInList(temp.brands, brand) })
                            }
                          />
                          {checked && <span>✓</span>}
                          {brand}
                        </label>
                      );
                    })}
                  </div>
                )}
              </section>

              {/* دسته‌بندی */}
              <section>
                <h3 className="font-black text-sm text-gray-800 mb-3">📂 دسته‌بندی</h3>
                {allCategories.length === 0 ? (
                  <p className="text-xs text-gray-400">دسته‌ای پیدا نشد.</p>
                ) : (
                  <div className="space-y-2">
                    {allCategories.map((cat) => {
                      const checked = temp.categories.includes(cat);
                      return (
                        <label
                          key={cat}
                          className={`cursor-pointer flex items-center justify-between gap-3 px-4 py-3 rounded-xl border transition ${
                            checked
                              ? "bg-cyan-50 border-cyan-400 shadow-sm"
                              : "bg-gray-50 border-gray-200 hover:border-cyan-300"
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <span
                              className={`w-5 h-5 rounded-md border-2 flex items-center justify-center text-xs font-black transition ${
                                checked
                                  ? "bg-cyan-500 border-cyan-500 text-white"
                                  : "border-gray-300 text-transparent"
                              }`}
                            >
                              ✓
                            </span>
                            <span className="text-sm font-bold text-gray-700">{cat}</span>
                          </span>
                          <input
                            type="checkbox"
                            className="hidden"
                            checked={checked}
                            onChange={() =>
                              setTemp({
                                ...temp,
                                categories: toggleInList(temp.categories, cat),
                              })
                            }
                          />
                        </label>
                      );
                    })}
                  </div>
                )}
              </section>
            </div>

            {/* فوتر مدال */}
            <div className="border-t border-gray-100 p-4 sm:px-6 flex gap-3 bg-gray-50/60">
              <button
                type="button"
                onClick={applyFilters}
                className="flex-1 h-12 rounded-2xl bg-gradient-to-l from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-black text-sm shadow-lg shadow-blue-200 transition active:scale-[0.98]"
              >
                اعمال فیلترها
              </button>
              <button
                type="button"
                onClick={() => setTemp(emptyFilters)}
                className="h-12 px-5 rounded-2xl bg-white border border-gray-200 text-gray-600 font-black text-sm hover:bg-red-50 hover:border-red-200 hover:text-red-600 transition"
              >
                حذف
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`@keyframes slideUp { from { transform: translateY(24px); opacity: 0.6; } to { transform: translateY(0); opacity: 1; } }`}</style>
    </>
  );
}