"use client";

import { useState } from "react";
import Image from "next/image";
import { products, testimonials } from "@/lib/data";
import ProductCard from "./ProductCard";
import {
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  StarIcon,
} from "./Icons";

/* ---------- Product carousel: 3 visible, arrows slide by one ---------- */
export function ProductCarousel() {
  const [start, setStart] = useState(0);
  const visible = 3;
  const maxStart = products.length - visible;

  const prev = () => setStart((s) => (s <= 0 ? maxStart : s - 1));
  const next = () => setStart((s) => (s >= maxStart ? 0 : s + 1));
  const shown = products.slice(start, start + visible);

  return (
    <div className="relative">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
      <button
        onClick={prev}
        aria-label="السابق"
        className="absolute -right-2 top-[38%] hidden h-10 w-10 items-center justify-center rounded-full bg-white shadow-md transition hover:bg-blush-bg md:flex lg:-right-5"
      >
        <ChevronRightIcon className="h-5 w-5" />
      </button>
      <button
        onClick={next}
        aria-label="التالي"
        className="absolute -left-2 top-[38%] hidden h-10 w-10 items-center justify-center rounded-full bg-white shadow-md transition hover:bg-blush-bg md:flex lg:-left-5"
      >
        <ChevronLeftIcon className="h-5 w-5" />
      </button>
      <div className="mt-6 flex justify-center gap-2 md:hidden">
        <button
          onClick={prev}
          aria-label="السابق"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md"
        >
          <ChevronRightIcon className="h-5 w-5" />
        </button>
        <button
          onClick={next}
          aria-label="التالي"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md"
        >
          <ChevronLeftIcon className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

/* ---------- Testimonials carousel ---------- */
export function Testimonials() {
  const [index, setIndex] = useState(0);
  const t = testimonials[index];
  const prev = () => setIndex((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === testimonials.length - 1 ? 0 : i + 1));

  return (
    <div className="relative">
      <div className="flex flex-col items-center justify-center gap-7 sm:flex-row">
        {t.avatar ? (
          <Image
            src={t.avatar}
            alt={t.name}
            width={96}
            height={96}
            className="h-24 w-24 shrink-0 rounded-full border-[3px] border-white object-cover"
          />
        ) : (
          <span className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full border-[3px] border-white bg-blush font-heading text-4xl font-bold text-brand">
            {t.initials}
          </span>
        )}
        <div className="relative max-w-[430px] rounded-2xl bg-white px-8 py-7 text-center text-ink">
          <span className="mb-3 block font-heading text-[44px] leading-[0.5] text-brand">
            &rdquo;
          </span>
          <p className="leading-relaxed">{t.quote}</p>
          <div className="mt-3 flex justify-center gap-0.5 text-gold">
            {Array.from({ length: 5 }).map((_, i) => (
              <StarIcon key={i} filled className="h-[18px] w-[18px]" />
            ))}
          </div>
          <b className="mt-1 block text-sm">{t.name}</b>
        </div>
      </div>
      <button
        onClick={prev}
        aria-label="السابق"
        className="absolute right-2 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-forest shadow-md md:flex"
      >
        <ChevronRightIcon className="h-5 w-5" />
      </button>
      <button
        onClick={next}
        aria-label="التالي"
        className="absolute left-2 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-forest shadow-md md:flex"
      >
        <ChevronLeftIcon className="h-5 w-5" />
      </button>
      <div className="mt-6 flex justify-center gap-2">
        {testimonials.map((_, i) => (
          <button
            key={i}
            aria-label={`رأي رقم ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-2.5 rounded-full transition-all ${
              i === index ? "w-7 bg-brand" : "w-2.5 bg-white/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

/* ---------- Newsletter form ---------- */
export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("من فضلك أدخلي بريدًا إلكترونيًا صحيحًا");
      return;
    }
    setError("");
    setDone(true);
  };

  if (done) {
    return (
      <div className="flex items-center gap-3 rounded-full bg-white/95 px-6 py-3 font-bold text-forest">
        <CheckIcon className="h-5 w-5 text-brand" />
        أهلًا بك في عائلة الورد! ستصلك عروضنا قريبًا.
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="w-full max-w-[420px]">
      <div className="flex rounded-full bg-white p-1.5 shadow">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="بريدك الإلكتروني"
          className="min-w-0 flex-1 rounded-full px-4 py-2 text-sm text-ink outline-none placeholder:text-muted"
          aria-label="البريد الإلكتروني"
        />
        <button
          type="submit"
          className="shrink-0 rounded-full bg-forest px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-forest-2"
        >
          اشتركي
        </button>
      </div>
      {error && <p className="mt-2 text-sm font-medium text-white">{error}</p>}
    </form>
  );
}
