import Link from "next/link";
import { ArrowLeftIcon } from "@/components/Icons";

export default function NotFound() {
  return (
    <div className="px-6 py-24 text-center md:px-14">
      <p className="font-heading text-[72px] font-bold leading-none text-brand">
        404
      </p>
      <h1 className="mt-4 font-heading text-[36px] font-bold">
        الصفحة مش موجودة
      </h1>
      <p className="mx-auto mt-3 max-w-[480px] leading-[1.9] text-muted">
        يبدو أن الصفحة التي تبحثين عنها غير موجودة أو تم نقلها. لا تقلقي،
        أجمل البوكيهات ما زالت في انتظارك.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-brand px-8 py-3 font-bold text-white transition-colors hover:bg-brand-dark"
        >
          العودة للرئيسية
          <ArrowLeftIcon className="h-4 w-4" />
        </Link>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 rounded-full border-2 border-brand px-8 py-3 font-bold text-brand transition-colors hover:bg-blush-bg"
        >
          تسوقي البوكيهات
        </Link>
      </div>
    </div>
  );
}
