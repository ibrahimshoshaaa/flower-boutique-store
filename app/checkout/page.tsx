"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FREE_SHIPPING_AT, formatPrice, SHIPPING_FEE } from "@/lib/data";
import { useCart } from "@/lib/cart";
import {
  generateOrderCode,
  linesToItems,
  saveOrder,
  type Order,
} from "@/lib/orders";
import { BoxIcon, CheckIcon } from "@/components/Icons";

const CITIES = [
  "القاهرة",
  "الجيزة",
  "الإسكندرية",
  "المنصورة",
  "طنطا",
  "الزقازيق",
  "أسيوط",
  "المنيا",
  "سوهاج",
  "أخرى",
];

type Errors = Partial<Record<"name" | "phone" | "city" | "address", string>>;

export default function CheckoutPage() {
  const { lines, subtotal, clear } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState(CITIES[0]);
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [order, setOrder] = useState<Order | null>(null);

  const shipping = subtotal >= FREE_SHIPPING_AT || subtotal === 0 ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  const inputCls = (hasError: boolean) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-[15px] outline-none transition focus:border-brand ${
      hasError ? "border-red-500" : "border-black/10"
    }`;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Errors = {};
    if (name.trim().length < 3) errs.name = "من فضلك أدخلي الاسم الكامل";
    if (!/^01[0-9]{9}$/.test(phone.trim()))
      errs.phone = "رقم الهاتف يجب أن يكون 11 رقمًا ويبدأ بـ 01";
    if (!city) errs.city = "اختاري المحافظة";
    if (address.trim().length < 8) errs.address = "من فضلك أدخلي العنوان بالتفصيل";
    setErrors(errs);
    if (Object.keys(errs).length > 0 || lines.length === 0) return;

    const code = generateOrderCode();
    const newOrder: Order = {
      code,
      name: name.trim(),
      phone: phone.trim(),
      city,
      address: address.trim(),
      notes: notes.trim(),
      items: linesToItems(lines),
      subtotal,
      shipping,
      total,
      date: new Date().toISOString(),
      status: "received",
    };
    saveOrder(newOrder);
    clear();
    setOrder(newOrder);
  };

  /* ---------- Success screen ---------- */
  if (order) {
    return (
      <div className="mx-auto max-w-[680px] px-6 py-14 text-center md:px-14">
        <span className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-blush-bg">
          <CheckIcon className="h-10 w-10 text-brand" />
        </span>
        <h1 className="font-heading text-[36px] font-bold leading-tight">
          تم استلام <span className="text-brand">طلبك!</span>
        </h1>
        <p className="mt-2 leading-relaxed text-muted">
          شكرًا لك {order.name}، سنتصل بك على {order.phone} لتأكيد الطلب،
          والدفع عند الاستلام.
        </p>
        <div className="mt-6 rounded-2xl bg-blush-bg px-6 py-5">
          <p className="text-sm font-bold text-muted">كود تتبع طلبك</p>
          <p className="mt-1 font-heading text-3xl font-bold tracking-[2px] text-brand" dir="ltr">
            {order.code}
          </p>
          <p className="mt-1 text-xs text-muted">
            احتفظي بالكود لتتبع حالة طلبك من صفحة تتبع الطلب.
          </p>
        </div>
        <div className="mt-6 rounded-2xl border border-black/5 p-6 text-right">
          <h2 className="mb-4 font-heading text-xl font-bold">ملخص الطلب</h2>
          {order.items.map((item) => (
            <div key={item.slug} className="flex justify-between py-1.5 text-[15px]">
              <span>
                {item.name} × {item.qty}
              </span>
              <b>{formatPrice(item.price * item.qty)}</b>
            </div>
          ))}
          <div className="mt-3 flex justify-between border-t border-black/10 pt-3 text-lg font-bold">
            <span>الإجمالي (الدفع عند الاستلام)</span>
            <span className="text-brand">{formatPrice(order.total)}</span>
          </div>
        </div>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href={`/track?code=${order.code}`}
            className="rounded-full bg-forest px-8 py-3 font-bold text-white transition-colors hover:bg-forest-2"
          >
            تتبعي طلبك
          </Link>
          <Link
            href="/shop"
            className="rounded-full bg-brand px-8 py-3 font-bold text-white transition-colors hover:bg-brand-dark"
          >
            متابعة التسوق
          </Link>
        </div>
      </div>
    );
  }

  /* ---------- Empty cart ---------- */
  if (lines.length === 0) {
    return (
      <div className="px-6 py-20 text-center md:px-14">
        <BoxIcon className="mx-auto mb-4 h-16 w-16 text-blush" />
        <h1 className="font-heading text-[36px] font-bold">لا يوجد طلب لإتمامه</h1>
        <p className="mt-2 text-muted">سلتك فارغة، أضيفي بوكيه أولًا ثم أكملي الطلب.</p>
        <Link
          href="/shop"
          className="mt-6 inline-flex rounded-full bg-brand px-8 py-3 font-bold text-white transition-colors hover:bg-brand-dark"
        >
          تسوقي الآن
        </Link>
      </div>
    );
  }

  /* ---------- Form ---------- */
  return (
    <div className="px-6 py-12 md:px-14">
      <h1 className="mb-8 text-center font-heading text-[38px] font-bold">
        إتمام <span className="text-brand">الطلب</span>
      </h1>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.6fr_1fr]">
        <form onSubmit={submit} noValidate className="flex flex-col gap-5">
          <div>
            <label htmlFor="name" className="mb-1.5 block text-sm font-bold">
              الاسم الكامل
            </label>
            <input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="مثال: سارة محمد أحمد"
              className={inputCls(!!errors.name)}
            />
            {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="phone" className="mb-1.5 block text-sm font-bold">
              رقم الهاتف
            </label>
            <input
              id="phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/[^\d]/g, ""))}
              placeholder="01xxxxxxxxx"
              inputMode="tel"
              dir="ltr"
              className={`${inputCls(!!errors.phone)} text-right`}
            />
            {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
          </div>
          <div>
            <label htmlFor="city" className="mb-1.5 block text-sm font-bold">
              المحافظة
            </label>
            <select
              id="city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className={inputCls(!!errors.city)}
            >
              {CITIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            {errors.city && <p className="mt-1 text-sm text-red-600">{errors.city}</p>}
          </div>
          <div>
            <label htmlFor="address" className="mb-1.5 block text-sm font-bold">
              العنوان بالتفصيل
            </label>
            <textarea
              id="address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="الشارع، رقم العمارة، الدور، الشقة، علامة مميزة"
              rows={3}
              className={`${inputCls(!!errors.address)} resize-none`}
            />
            {errors.address && <p className="mt-1 text-sm text-red-600">{errors.address}</p>}
          </div>
          <div>
            <label htmlFor="notes" className="mb-1.5 block text-sm font-bold">
              ملاحظات (اختياري)
            </label>
            <textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="أي تفاصيل إضافية عن الطلب أو التوصيل…"
              rows={2}
              className={`${inputCls(false)} resize-none`}
            />
          </div>
          <button
            type="submit"
            className="mt-2 rounded-full bg-brand py-4 text-lg font-bold text-white transition-colors hover:bg-brand-dark"
          >
            تأكيد الطلب — {formatPrice(total)} (الدفع عند الاستلام)
          </button>
        </form>

        {/* Summary */}
        <div className="h-fit rounded-2xl border border-black/5 bg-blush-bg/60 p-6 lg:sticky lg:top-32">
          <h2 className="font-heading text-2xl font-bold">طلبك</h2>
          <div className="mt-4 flex flex-col gap-3">
            {lines.map(({ product, qty }) => (
              <div key={product.slug} className="flex items-center gap-3">
                <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-white">
                  <Image
                    src={product.image}
                    alt={product.alt}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </span>
                <span className="min-w-0 flex-1 text-sm font-medium leading-snug">
                  {product.name} × {qty}
                </span>
                <b className="text-sm">{formatPrice(product.price * qty)}</b>
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-2 border-t border-black/10 pt-4 text-[15px]">
            <div className="flex justify-between">
              <span className="text-muted">المجموع الفرعي</span>
              <b>{formatPrice(subtotal)}</b>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">الشحن</span>
              <b>{shipping === 0 ? "مجاني" : formatPrice(shipping)}</b>
            </div>
            <div className="flex justify-between text-lg font-bold">
              <span>الإجمالي</span>
              <span className="text-brand">{formatPrice(total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
