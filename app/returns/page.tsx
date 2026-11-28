import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeftIcon, CheckIcon, FlowerIcon, GiftIcon, ShieldIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "الإرجاع والاستبدال",
  description:
    "سياسة الإرجاع والاستبدال في شو فلورست — استبدال أو استرداد خلال 24 ساعة للبوكيهات التالفة أو المختلفة عن طلبك.",
};

export default function ReturnsPage() {
  return (
    <div>
      {/* Intro */}
      <section className="px-6 py-12 text-center md:px-14">
        <h1 className="font-heading text-[42px] font-bold leading-tight">
          الإرجاع <span className="text-brand">والاستبدال</span>
        </h1>
        <p className="mx-auto mt-4 max-w-[620px] leading-[1.95] text-muted">
          الورد منتج طبيعي سريع التلف، لذلك نهتم أن يصلك بوكيهك في أفضل حالة.
          ولو وصل فيه أي مشكلة، حقك محفوظ: استبدال أو استرداد خلال 24 ساعة
          من الاستلام.
        </p>
      </section>

      {/* Policy cards */}
      <section className="px-6 pb-14 md:px-14">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {[
            {
              Icon: ShieldIcon,
              t: "ضمان 24 ساعة",
              d: "لو البوكيه وصل تالف أو مختلف عن طلبك، يحق لك الاستبدال أو الاسترداد خلال 24 ساعة من الاستلام.",
            },
            {
              Icon: FlowerIcon,
              t: "أرسلي صورة",
              d: "كل ما نحتاجه صورة واضحة للبوكيه عند استلامه، حتى نراجع المشكلة ونحلها لك بأسرع وقت.",
            },
            {
              Icon: GiftIcon,
              t: "استبدال أو استرداد",
              d: "نستبدل البوكيه بآخر جديد، أو نرد لك المبلغ بالكامل — الاختيار لك.",
            },
          ].map(({ Icon, t, d }) => (
            <div key={t} className="rounded-2xl bg-blush-bg/50 p-6 text-center">
              <span className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-white">
                <Icon className="h-7 w-7 text-brand" />
              </span>
              <b className="block text-[16px]">{t}</b>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How to request */}
      <section className="bg-blush-bg/50 px-6 py-14 md:px-14">
        <h2 className="mb-8 text-center font-heading text-[32px] font-bold">
          كيف تطلبين <span className="text-brand">الإرجاع؟</span>
        </h2>
        <div className="mx-auto max-w-[680px] space-y-4">
          {[
            {
              n: "1",
              t: "تواصلي معنا خلال 24 ساعة",
              d: "من صفحة تواصل معنا أو على هاتفنا، وأخبرينا برقم الطلب أو كود التتبع الخاص بك.",
            },
            {
              n: "2",
              t: "أرسلي صورة للبوكيه",
              d: "صورة واضحة توضح المشكلة تساعدنا على مراجعة الحالة واتخاذ القرار بسرعة.",
            },
            {
              n: "3",
              t: "الاستبدال أو الاسترداد",
              d: "سنرسل لك بوكيهًا بديلًا، أو نرد لك المبلغ نقدًا عند استلام المرتجع، أو خلال 3 أيام عمل بالطريقة المتفق عليها.",
            },
          ].map(({ n, t, d }) => (
            <div key={n} className="flex gap-4 rounded-2xl bg-white p-6 shadow-sm">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand font-heading text-[18px] font-bold text-white">
                {n}
              </span>
              <div>
                <b className="block text-[16px]">{t}</b>
                <p className="mt-1.5 leading-[1.9] text-muted">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Exceptions */}
      <section className="px-6 py-14 md:px-14">
        <h2 className="mb-6 text-center font-heading text-[32px] font-bold">
          ملاحظات <span className="text-brand">مهمة</span>
        </h2>
        <div className="mx-auto max-w-[680px] space-y-3">
          {[
            "البوكيهات المخصصة التي تُجهَّز حسب طلبك لا يمكن إرجاعها بعد تجهيزها، إلا إذا وصلت تالفة أو مختلفة عن المتفق عليه.",
            "لا يمكن قبول الإرجاع بعد مرور أكثر من 24 ساعة على الاستلام، لأن الورد منتج طبيعي يذبل مع الوقت.",
            "يرجى فحص البوكيه عند الاستلام والتأكد من سلامته قبل مغادرة مندوب التوصيل.",
          ].map((note) => (
            <div key={note} className="flex items-start gap-3 rounded-2xl border border-black/5 bg-white p-5 shadow-sm">
              <CheckIcon className="mt-1 h-5 w-5 shrink-0 text-brand" />
              <p className="leading-[1.9] text-muted">{note}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-brand px-8 py-3 font-bold text-white transition-colors hover:bg-brand-dark"
          >
            تواصلي معنا لطلب إرجاع
            <ArrowLeftIcon className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
