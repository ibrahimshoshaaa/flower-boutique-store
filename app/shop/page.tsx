"use client";

import { useMemo, useState } from "react";
import { categories, products, type Category } from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import { SearchIcon } from "@/components/Icons";

type Sort = "featured" | "price-asc" | "price-desc";

export default function ShopPage() {
  const [category, setCategory] = useState<(typeof categories)[number]>("الكل");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("featured");

  const filtered = useMemo(() => {
    let list = products;
    if (category !== "الكل") {
      list = list.filter((p) => p.category === (category as Category));
    }
    const q = query.trim();
    if (q) {
      list = list.filter((p) => p.name.includes(q) || p.description.includes(q));
    }
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [category, query, sort]);

  return (
    <div className="px-6 py-12 md:px-14">
      <div className="mb-8 text-center">
        <h1 className="font-heading text-[42px] font-bold leading-tight">
          تسوقي <span className="text-brand">البوكيهات</span>
        </h1>
        <p className="mt-1 text-muted">
          {products.length} بوكيهات طازجة، مصممة بحب لكل مناسباتك.
        </p>
      </div>

      {/* Search */}
      <div className="mx-auto mb-6 flex max-w-[480px] items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-1 shadow-sm">
        <SearchIcon className="h-5 w-5 shrink-0 text-muted" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="ابحثي عن بوكيه…"
          className="min-w-0 flex-1 bg-transparent py-2.5 text-[15px] outline-none placeholder:text-muted"
          aria-label="بحث في المتجر"
        />
      </div>

      {/* Filters + sort */}
      <div className="mb-9 flex flex-wrap items-center justify-center gap-2.5">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`rounded-full px-5 py-2 text-sm font-bold transition-colors ${
              category === c
                ? "bg-brand text-white"
                : "bg-blush-bg text-ink hover:bg-blush"
            }`}
          >
            {c}
          </button>
        ))}
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as Sort)}
          className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-bold outline-none"
          aria-label="ترتيب حسب"
        >
          <option value="featured">ترتيب: المميز أولًا</option>
          <option value="price-asc">السعر: من الأقل للأعلى</option>
          <option value="price-desc">السعر: من الأعلى للأقل</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-blush-bg px-6 py-16 text-center">
          <p className="font-heading text-2xl font-bold">لا توجد نتائج مطابقة</p>
          <p className="mt-2 text-muted">جرّبي كلمة بحث مختلفة أو تصنيفًا آخر.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3">
          {filtered.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
