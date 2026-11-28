"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { formatPrice } from "@/lib/data";
import { findOrder, STATUS_LABELS, type Order, type OrderStatus } from "@/lib/orders";
import { BoxIcon, CheckIcon, SearchIcon } from "@/components/Icons";

const STEPS: OrderStatus[] = ["received", "preparing", "onway", "delivered"];

function TrackInner() {
  const searchParams = useSearchParams();
  const [code, setCode] = useState("");
  const [searched, setSearched] = useState(false);
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    const preset = searchParams.get("code");
    if (preset) {
      setCode(preset);
      const found = findOrder(preset);
      setOrder(found ?? null);
      setSearched(true);
    }
  }, [searchParams]);

  const search = (e?: React.FormEvent) => {
    e?.preventDefault();
    const found = findOrder(code);
    setOrder(found ?? null);
    setSearched(true);
  };

  const currentStep = order ? STEPS.indexOf(order.status) : -1;

  return (
    <div className="mx-auto max-w-[680px] px-6 py-12 md:px-14">
      <div className="mb-8 text-center">
        <h1 className="font-heading text-[38px] font-bold">
          تتبع <span className="text-brand">طلبك</span>
        </h1>
        <p className="mt-1 text-muted">
          أدخلي كود الطلب الذي استلمتِه بعد تأكيد الشراء (مثال: F-AB12-CD34).
        </p>
      </div>

      <form onSubmit={search} className="mx-auto flex max-w-[480px] items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-1.5 shadow-sm">
        <SearchIcon className="h-5 w-5 shrink-0 text-muted" />
        <input
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          placeholder="F-XXXX-XXXX"
          dir="ltr"
          className="min-w-0 flex-1 bg-transparent py-2 text-center text-[15px] font-bold tracking-[2px] outline-none placeholder:text-muted"
          aria-label="كود الطلب"
        />
        <button
          type="submit"
          className="shrink-0 rounded-full bg-brand px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-dark"
        >
          بحث
        </button>
      </form>

      {searched && !order && (
        <div className="mt-8 rounded-2xl bg-blush-bg px-6 py-10 text-center">
          <BoxIcon className="mx-auto mb-3 h-12 w-12 text-brand" />
          <p className="font-heading text-2xl font-bold">لم نجد طلبًا بهذا الكود</p>
          <p className="mt-2 text-muted">
            تأكدي من كتابة الكود كما وصلك تمامًا، أو تواصلي معنا للمساعدة.
          </p>
        </div>
      )}

      {order && (
        <div className="mt-8 rounded-2xl border border-black/5 p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-sm text-muted">كود الطلب</p>
              <p className="font-heading text-2xl font-bold tracking-[2px] text-brand" dir="ltr">
                {order.code}
              </p>
            </div>
            <span className="rounded-full bg-forest px-4 py-1.5 text-sm font-bold text-white">
              {STATUS_LABELS[order.status]}
            </span>
          </div>

          {/* Status steps */}
          <div className="mt-8 flex items-start">
            {STEPS.map((step, i) => {
              const done = i <= currentStep;
              return (
                <div key={step} className="flex flex-1 flex-col items-center last:flex-none">
                  <div className="flex w-full items-center">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 font-bold ${
                        done
                          ? "border-brand bg-brand text-white"
                          : "border-black/15 bg-white text-muted"
                      }`}
                    >
                      {done ? <CheckIcon className="h-4 w-4" /> : i + 1}
                    </span>
                    {i < STEPS.length - 1 && (
                      <span
                        className={`mx-1 h-0.5 flex-1 ${i < currentStep ? "bg-brand" : "bg-black/10"}`}
                      />
                    )}
                  </div>
                  <span className={`mt-2 text-center text-xs font-bold leading-tight ${done ? "text-ink" : "text-muted"}`}>
                    {STATUS_LABELS[step]}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-8 border-t border-black/10 pt-5 text-[15px]">
            <div className="flex justify-between py-1">
              <span className="text-muted">الاسم</span>
              <b>{order.name}</b>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-muted">المدينة</span>
              <b>{order.city}</b>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-muted">العنوان</span>
              <b className="text-left">{order.address}</b>
            </div>
            <div className="mt-3 border-t border-black/10 pt-3">
              {order.items.map((item) => (
                <div key={item.slug} className="flex justify-between py-1">
                  <span>
                    {item.name} × {item.qty}
                  </span>
                  <b>{formatPrice(item.price * item.qty)}</b>
                </div>
              ))}
              <div className="mt-2 flex justify-between border-t border-black/10 pt-2 text-lg font-bold">
                <span>الإجمالي</span>
                <span className="text-brand">{formatPrice(order.total)}</span>
              </div>
              <p className="mt-1 text-xs text-muted">الدفع عند الاستلام</p>
            </div>
          </div>
        </div>
      )}

      <div className="mt-8 text-center">
        <Link href="/shop" className="font-bold text-brand hover:text-brand-dark">
          متابعة التسوق ←
        </Link>
      </div>
    </div>
  );
}

export default function TrackPage() {
  return (
    <Suspense>
      <TrackInner />
    </Suspense>
  );
}
