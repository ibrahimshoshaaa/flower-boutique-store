"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { formatPrice, type Product } from "@/lib/data";
import { useCart } from "@/lib/cart";
import { CheckIcon } from "./Icons";

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    add(product.slug, 1);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  };

  return (
    <div className="group">
      <Link href={`/product/${product.slug}`} className="block">
        <div className="relative aspect-[4/3.4] overflow-hidden rounded-2xl bg-blush-bg">
          <Image
            src={product.image}
            alt={product.alt}
            fill
            sizes="(max-width: 768px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {product.badge && (
            <span className="absolute right-3 top-3 rounded-full bg-brand px-3 py-1 text-xs font-bold text-white shadow">
              {product.badge}
            </span>
          )}
        </div>
        <h3 className="mt-3 text-center font-heading text-[16px] font-bold leading-snug sm:text-[19px]">
          {product.name}
        </h3>
        <div className="mt-1 flex items-center justify-center gap-2">
          <span className="font-bold text-brand">{formatPrice(product.price)}</span>
          <span className="text-sm text-muted line-through">
            {formatPrice(product.oldPrice)}
          </span>
        </div>
      </Link>
      <button
        onClick={handleAdd}
        className={`mx-auto mt-3 flex w-[92%] items-center justify-center gap-2 rounded-full py-2.5 text-sm font-bold text-white transition-colors sm:w-[75%] ${
          added ? "bg-forest" : "bg-brand hover:bg-brand-dark"
        }`}
      >
        {added ? (
          <>
            <CheckIcon className="h-4 w-4" />
            تمت الإضافة للسلة
          </>
        ) : (
          "أضيفي للسلة"
        )}
      </button>
    </div>
  );
}
