"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/lib/cart";
import { STORE } from "@/lib/data";
import {
  CartIcon,
  CloseIcon,
  MenuIcon,
  RoseMark,
  SearchIcon,
} from "./Icons";

const NAV = [
  { href: "/", label: "الرئيسية" },
  { href: "/shop", label: "المتجر" },
  { href: "/about", label: "من نحن" },
  { href: "/blog", label: "المدونة" },
  { href: "/contact", label: "تواصل معنا" },
];

export default function Header() {
  const pathname = usePathname();
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <div className="sticky top-0 z-50">
      {/* Top bar */}
      <div className="flex items-center justify-between bg-forest px-4 py-2 text-[13px] text-white md:px-10">
        <span>شحن مجاني للطلبات فوق 750 جنيه</span>
        <span className="flex items-center gap-2">
          <Link href="/track" className="hover:text-blush">
            تتبع الطلب
          </Link>
          <span className="text-white/50">|</span>
          <Link href="/contact" className="hover:text-blush">
            مساعدة
          </Link>
        </span>
      </div>

      {/* Main header */}
      <header className="border-b border-black/5 bg-white px-4 py-3 md:px-10">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-blush-bg">
              <RoseMark className="h-7 w-7" />
            </span>
            <span className="font-heading text-[21px] font-bold leading-[1.15]">
              بوتيك الورد
              <br />
              الفاخر
            </span>
          </Link>

          <nav className="hidden items-center gap-7 md:flex">
            {NAV.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={
                    active
                      ? "border-b-2 border-brand pb-1 font-medium text-brand"
                      : "pb-1 font-medium text-ink transition-colors hover:text-brand"
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href="/shop"
              aria-label="بحث"
              className="text-ink transition-colors hover:text-brand"
            >
              <SearchIcon className="h-[22px] w-[22px]" />
            </Link>
            <Link
              href="/cart"
              aria-label="سلة التسوق"
              className="relative text-ink transition-colors hover:text-brand"
            >
              <CartIcon className="h-[22px] w-[22px]" />
              {count > 0 && (
                <span className="absolute -left-2 -top-2 flex h-[17px] w-[17px] items-center justify-center rounded-full bg-brand text-[11px] font-bold text-white">
                  {count > 99 ? "99+" : count}
                </span>
              )}
            </Link>
            <button
              className="text-ink md:hidden"
              aria-label="القائمة"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? (
                <CloseIcon className="h-6 w-6" />
              ) : (
                <MenuIcon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <nav className="mt-3 flex flex-col gap-1 border-t border-black/5 pt-3 md:hidden">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-2.5 font-medium ${
                  pathname === item.href
                    ? "bg-blush-bg text-brand"
                    : "text-ink hover:bg-blush-bg"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/track"
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 font-medium text-ink hover:bg-blush-bg"
            >
              تتبع الطلب
            </Link>
          </nav>
        )}
      </header>
    </div>
  );
}
