import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeftIcon, CalendarIcon, PinIcon, TruckIcon } from "@/components/Icons";
import { FREE_SHIPPING_AT, SHIPPING_FEE } from "@/lib/data";

export const metadata: Metadata = {
  title: "الشحن والتوصيل",
  description:
    "اعرفي رسوم الشحن ومواعيد التوصيل في شو فلورست — شحن مجاني للطلبات فوق 750 جنيه وتوصيل في نفس اليوم داخل القاهرة والجيزة.",
};

export default function ShippingPage() {
  return (
    <div>
      {/* Intro */}
      <section className="px-6 py-12 text-center md:px-14">
        <h1 className="font-heading text-[42px] font-bold leading-tight">
          الشحن <span className="text-brand">والتوصيل</span>
        </h1>
        <p className="mx-auto mt-4 max-w-[620px] leading-[1.95] text-muted">
          نوصل ورودك طازجة حتى باب البيت. اطلبي أونلاين وادفعي نقدًا عند
          الاستلام، وتابعي طلبك خطوة بخطوة من لحظة تأكيده حتى وصوله.
        </p>
      </section>

      {/* Key facts */}
      <section className="px-6 pb-14 md:px-14">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {[
            {
              Icon: TruckIcon,
              t: "شحن مجاني",
              d: `للطلبات فوق ${FREE_SHIPPING_AT} جنيه، وأي طلب أقل من كده رسوم الشحن ${SHIPPING_FEE} جنيه بس.`,
            },
            {
              Icon: CalendarIcon,
              t: "توصيل في نفس اليوم",
              d: "داخل القاهرة والجيزة للطلبات اللي بتتم قبل الساعة 2 ظهرًا.",
            },
            {
              Icon: PinIcon,
              t: "توصيل لكل المحافظات",
              d: "نوصل لباقي المحافظات خلال يوم إلى يومين عمل.",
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

      {/* Fees */}
      <section className="bg-blush-bg/50 px-6 py-14 md:px-14">
        <h2 className="mb-8 text-center font-heading text-[32px] font-bold">
          رسوم <span className="text-brand">الشحن</span>
        </h2>
        <div className="mx-auto max-w-[560px] overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="grid grid-cols-2 border-b border-black/5 bg-forest px-6 py-3.5 text-sm font-bold text-white">
            <span>قيمة الطلب</span>
            <span className="text-left">رسوم الشحن</span>
          </div>
          <div className="grid grid-cols-2 border-b border-black/5 px-6 py-4 text-[15px]">
            <span>أقل من {FREE_SHIPPING_AT} جنيه</span>
            <span className="text-left font-bold">{SHIPPING_FEE} ج.م</span>
          </div>
          <div className="grid grid-cols-2 px-6 py-4 text-[15px]">
            <span>{FREE_SHIPPING_AT} جنيه فأكثر</span>
            <span className="text-left font-bold text-brand">مجاني</span>
          </div>
        </div>
      </section>

      {/* Delivery times */}
      <section className="px-6 py-14 md:px-14">
        <h2 className="mb-8 text-center font-heading text-[32px] font-bold">
          مواعيد <span className="text-brand">التوصيل</span>
        </h2>
        <div className="mx-auto max-w-[680px] space-y-4">
          {[
            {
              t: "القاهرة والجيزة — نفس اليوم",
              d: "للطلبات اللي بتتم قبل الساعة 2 ظهرًا، يصلك البوكيه في نفس اليوم. الطلبات بعد 2 ظهرًا توصل تاني يوم.",
            },
            {
              t: "باقي المحافظات — من يوم إلى يومين",
              d: "نوصل لجميع المحافظات خلال يوم إلى يومين عمل، حسب المحافظة ومواعيد شركة الشحن.",
            },
            {
              t: "المناسبات والزفاف",
              d: "لحفلات الزفاف والمناسبات الكبيرة، نرجو الحجز قبلها بأسبوع على الأقل حتى نجهز تنسيقك كما تحلمين.",
            },
          ].map(({ t, d }) => (
            <div key={t} className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
              <b className="block text-[16px]">{t}</b>
              <p className="mt-1.5 leading-[1.9] text-muted">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tracking + notes */}
      <section className="bg-forest px-6 py-14 text-center text-white md:px-14">
        <h2 className="font-heading text-[32px] font-bold">
          تتبعي <span className="text-brand">طلبك</span>
        </h2>
        <p className="mx-auto mt-3 max-w-[560px] leading-[1.9] text-[#cfe0d4]">
          بعد تأكيد طلبك هتستلمي كود تتبع بصيغة F-XXXX-XXXX، تقدري تدخليه في
          صفحة تتبع الطلب وتعرفي حالة طلبك في أي وقت.
        </p>
        <Link
          href="/track"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand px-8 py-3 font-bold text-white transition-colors hover:bg-brand-dark"
        >
          تتبع الطلب
          <ArrowLeftIcon className="h-4 w-4" />
        </Link>
        <p className="mx-auto mt-8 max-w-[560px] text-sm leading-[1.9] text-[#cfe0d4]">
          ملاحظات مهمة: الدفع نقدًا عند الاستلام فقط. من فضلك تأكدي من
          البوكيه عند الاستلام، ولو فيه أي مشكلة تواصلي معنا خلال 24 ساعة من
          الاستلام وسنساعدك فورًا.
        </p>
      </section>
    </div>
  );
}
