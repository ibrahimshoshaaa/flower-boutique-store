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
            <span className="absolute right-2 top-2 rounded-full bg-brand px-2 py-0.5 text-[10px] font-bold text-white shadow sm:right-3 sm:top-3 sm:px-3 sm:py-1 sm:text-xs">
              {product.badge}
            </span>
          )}
        </div>
        <h3 className="mt-2 text-center font-heading text-[12px] font-bold leading-tight sm:mt-3 sm:text-[16px] sm:leading-snug md:text-[19px]">
          {product.name}
        </h3>
        <div className="mt-1 flex items-center justify-center gap-1 sm:gap-2">
          <span className="text-[13px] font-bold text-brand sm:text-base">{formatPrice(product.price)}</span>
          <span className="text-[11px] text-muted line-through sm:text-sm">
            {formatPrice(product.oldPrice)}
          </span>
        </div>
      </Link>
      <button
        onClick={handleAdd}
        className={`mx-auto mt-2 flex w-auto items-center justify-center gap-1 rounded-full px-4 py-1.5 text-[11px] font-bold text-white transition-colors sm:mt-3 sm:w-[75%] sm:gap-2 sm:py-2.5 sm:text-sm ${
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
