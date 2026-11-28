"use client";

import Image from "next/image";
import Link from "next/link";
import { FREE_SHIPPING_AT, formatPrice, SHIPPING_FEE } from "@/lib/data";
import { useCart } from "@/lib/cart";
import { CartIcon, MinusIcon, PlusIcon, TrashIcon } from "@/components/Icons";

export default function CartPage() {
  const { lines, count, subtotal, setQty, remove } = useCart();
  const shipping = subtotal >= FREE_SHIPPING_AT || subtotal === 0 ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;
  const progress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_AT) * 100));
  const remaining = FREE_SHIPPING_AT - subtotal;

  if (lines.length === 0) {
    return (
      <div className="px-6 py-20 text-center md:px-14">
        <CartIcon className="mx-auto mb-4 h-16 w-16 text-blush" />
        <h1 className="font-heading text-[36px] font-bold">سلتك فارغة</h1>
        <p className="mt-2 text-muted">
          لم تضيفي أي بوكيه بعد. تصفحي المتجر واختاري ما يعجبك.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-flex rounded-full bg-brand px-8 py-3 font-bold text-white transition-colors hover:bg-brand-dark"
        >
          تسوقي الآن
        </Link>
      </div>
    );
  }

  return (
    <div className="px-6 py-12 md:px-14">
      <h1 className="mb-8 text-center font-heading text-[38px] font-bold">
        سلة <span className="text-brand">التسوق</span>
        <span className="mt-1 block font-body text-base font-normal text-muted">
          {count} {count === 1 ? "منتج" : "منتجات"} في سلتك
        </span>
      </h1>

      {/* Free shipping progress */}
      <div className="mb-8 rounded-2xl bg-blush-bg px-6 py-5">
        {remaining > 0 ? (
          <p className="mb-3 text-sm font-bold">
            أضيفي بقيمة {formatPrice(remaining)} واحصلي على شحن مجاني
          </p>
        ) : (
          <p className="mb-3 text-sm font-bold text-forest">
            رائع! طلبك مؤهل للشحن المجاني
          </p>
        )}
        <div className="h-2.5 overflow-hidden rounded-full bg-white">
          <div
            className="h-full rounded-full bg-brand transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.6fr_1fr]">
        {/* Items */}
        <div className="flex flex-col gap-5">
          {lines.map(({ product, qty }) => (
            <div
              key={product.slug}
              className="flex gap-4 rounded-2xl border border-black/5 bg-white p-4 shadow-sm"
            >
              <Link
                href={`/product/${product.slug}`}
                className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl bg-blush-bg"
              >
                <Image
                  src={product.image}
                  alt={product.alt}
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <Link
                  href={`/product/${product.slug}`}
                  className="font-heading text-lg font-bold leading-snug hover:text-brand"
                >
                  {product.name}
                </Link>
                <span className="mt-0.5 text-sm text-muted">{product.category}</span>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
                  <div className="flex items-center rounded-full border border-black/10">
                    <button
                      onClick={() => setQty(product.slug, qty + 1)}
                      aria-label="زيادة الكمية"
                      className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-blush-bg"
                    >
                      <PlusIcon className="h-4 w-4" />
                    </button>
                    <span className="w-7 text-center font-bold">{qty}</span>
                    <button
                      onClick={() => setQty(product.slug, qty - 1)}
                      aria-label="تقليل الكمية"
                      className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-blush-bg"
                    >
                      <MinusIcon className="h-4 w-4" />
                    </button>
                  </div>
                  <span className="font-bold text-brand">
                    {formatPrice(product.price * qty)}
                  </span>
                  <button
                    onClick={() => remove(product.slug)}
                    aria-label="حذف من السلة"
                    className="flex items-center gap-1 text-sm font-medium text-red-600 hover:text-red-800"
                  >
                    <TrashIcon className="h-4 w-4" />
                    حذف
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="h-fit rounded-2xl border border-black/5 bg-blush-bg/60 p-6 lg:sticky lg:top-32">
          <h2 className="font-heading text-2xl font-bold">ملخص الطلب</h2>
          <div className="mt-4 flex flex-col gap-3 border-b border-black/10 pb-4 text-[15px]">
            <div className="flex justify-between">
              <span className="text-muted">المجموع الفرعي</span>
              <b>{formatPrice(subtotal)}</b>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">الشحن</span>
              <b>{shipping === 0 ? "مجاني" : formatPrice(shipping)}</b>
            </div>
          </div>
          <div className="mt-4 flex justify-between text-lg font-bold">
            <span>الإجمالي</span>
            <span className="text-brand">{formatPrice(total)}</span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-muted">
            الدفع عند الاستلام — نقدًا أو بالبطاقة عند وصول طلبك.
          </p>
          <Link
            href="/checkout"
            className="mt-5 block rounded-full bg-brand py-3.5 text-center font-bold text-white transition-colors hover:bg-brand-dark"
          >
            إتمام الطلب
          </Link>
          <Link
            href="/shop"
            className="mt-3 block text-center text-sm font-bold text-forest hover:text-brand"
          >
            متابعة التسوق
          </Link>
        </div>
      </div>
    </div>
  );
}
