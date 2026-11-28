import type { Metadata } from "next";
import { STORE } from "@/lib/data";
import ContactForm from "@/components/ContactForm";
import { HeadsetIcon, MailIcon, PhoneIcon, PinIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "تواصل معنا",
  description: "تواصلي مع بوتيك الورد الفاخر لأي استفسار أو طلب خاص.",
};

export default function ContactPage() {
  return (
    <div className="px-6 py-12 md:px-14">
      <div className="mb-10 text-center">
        <h1 className="font-heading text-[42px] font-bold leading-tight">
          تواصلي <span className="text-brand">معنا</span>
        </h1>
        <p className="mt-1 text-muted">
          يسعدنا أن نسمع منك — استفسار، طلب خاص، أو مجرد تحية.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.4fr]">
        <div className="flex flex-col gap-4">
          {[
            {
              Icon: PinIcon,
              t: "العنوان",
              d: STORE.address,
            },
            {
              Icon: PhoneIcon,
              t: "الهاتف / واتساب",
              d: STORE.phone,
              ltr: true,
            },
            {
              Icon: MailIcon,
              t: "البريد الإلكتروني",
              d: STORE.email,
              ltr: true,
            },
            {
              Icon: HeadsetIcon,
              t: "ساعات العمل",
              d: "يوميًا من 9 صباحًا حتى 10 مساءً",
            },
          ].map(({ Icon, t, d, ltr }) => (
            <div
              key={t}
              className="flex items-start gap-4 rounded-2xl border border-black/5 bg-blush-bg/50 p-5"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white">
                <Icon className="h-6 w-6 text-brand" />
              </span>
              <div>
                <b className="block">{t}</b>
                <span className="mt-0.5 block text-[15px] text-muted" dir={ltr ? "ltr" : undefined}>
                  {d}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-black/5 p-6 md:p-8">
          <h2 className="mb-5 font-heading text-2xl font-bold">أرسلي لنا رسالة</h2>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
