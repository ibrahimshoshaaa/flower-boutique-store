"use client";

import { useState } from "react";
import { formatPrice, type Product } from "@/lib/data";
import { useCart } from "@/lib/cart";
import { CheckIcon, MinusIcon, PlusIcon } from "./Icons";

export default function AddToCartBox({ product }: { product: Product }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    add(product.slug, qty);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div>
      <div className="flex items-center gap-4">
        <div className="flex items-center rounded-full border border-black/10">
          <button
            onClick={() => setQty((q) => Math.min(q + 1, 99))}
            aria-label="زيادة الكمية"
            className="flex h-11 w-11 items-center justify-center rounded-full transition hover:bg-blush-bg"
          >
            <PlusIcon className="h-4 w-4" />
          </button>
          <span className="w-8 text-center font-bold">{qty}</span>
          <button
            onClick={() => setQty((q) => Math.max(q - 1, 1))}
            aria-label="تقليل الكمية"
            className="flex h-11 w-11 items-center justify-center rounded-full transition hover:bg-blush-bg"
          >
            <MinusIcon className="h-4 w-4" />
          </button>
        </div>
        <button
          onClick={handleAdd}
          className={`flex flex-1 items-center justify-center gap-2 rounded-full py-3.5 font-bold text-white transition-colors ${
            added ? "bg-forest" : "bg-brand hover:bg-brand-dark"
          }`}
        >
          {added ? (
            <>
              <CheckIcon className="h-5 w-5" />
              تمت الإضافة للسلة
            </>
          ) : (
            <>أضيفي للسلة — {formatPrice(product.price * qty)}</>
          )}
        </button>
      </div>
    </div>
  );
}
