import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { STORE } from "@/lib/data";
import {
  ArrowLeftIcon,
  DiamondIcon,
  GiftIcon,
  HeartIcon,
  SmileIcon,
} from "@/components/Icons";

export const metadata: Metadata = {
  title: "من نحن",
  description:
    "تعرفي على بوتيك الورد الفاخر — قصتنا، وقيمنا، ولماذا تختارين ورودنا لكل مناسباتك.",
};

export default function AboutPage() {
  return (
    <div>
      {/* Intro */}
      <section className="grid grid-cols-1 items-center gap-10 px-6 py-12 md:grid-cols-2 md:px-14">
        <div className="relative aspect-[4/3.4] overflow-hidden rounded-2xl bg-blush-bg">
          <Image
            src="/images/about.jpg"
            alt="بائعة ورد تحمل بوكيه"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
            priority
          />
        </div>
        <div>
          <h1 className="font-heading text-[42px] font-bold leading-tight">
            عن <span className="text-brand">البوتيك</span>
          </h1>
          <p className="mt-4 leading-[1.95] text-muted">
            بوتيك الورد الفاخر أكثر من مجرد محل ورد. بدأنا بحلم بسيط: أن نضع
            الجمال بين يدي كل من يحب، وأن نجعل الورد لغة يفهمها الجميع. نحن هنا
            لنضيف الجمال والأناقة لحياتك بتصاميم ورد مذهلة، نصنعها بحب لكل
            مناسباتك.
          </p>
          <p className="mt-3 leading-[1.95] text-muted">
            نختار ورودنا كل صباح من أفضل المزارع، وننسقها بأيدي خبيرات تنسيق
            يعشن تفاصيل الورد. كل بوكيه يخرج من بوتيكنا يحمل توقيعنا: طازج،
            أنيق، ومصمم ليُبهر.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="bg-blush-bg/50 px-6 py-14 md:px-14">
        <h2 className="mb-9 text-center font-heading text-[36px] font-bold">
          قيمنا <span className="text-brand">التي نؤمن بها</span>
        </h2>
        <div className="grid grid-cols-2 gap-6 text-center md:grid-cols-4">
          {[
            { Icon: DiamondIcon, t: "جودة فاخرة", d: "ورد طازج يُقطف يوم بيوم من أفضل المزارع." },
            { Icon: GiftIcon, t: "تغليف أنيق", d: "كل بوكيه يُغلَّف كهدية تليق بمن تحبين." },
            { Icon: HeartIcon, t: "صنع بحب", d: "كل تنسيق نصنعه كأننا نصنعه لأحبائنا." },
            { Icon: SmileIcon, t: "سعادة عملائنا", d: "رضاك هو مقياس نجاحنا الحقيقي." },
          ].map(({ Icon, t, d }) => (
            <div key={t} className="rounded-2xl bg-white p-6 shadow-sm">
              <span className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-blush-bg">
                <Icon className="h-7 w-7 text-brand" />
              </span>
              <b className="block text-[15px]">{t}</b>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats + CTA */}
      <section className="px-6 py-14 text-center md:px-14">
        <div className="mx-auto grid max-w-[720px] grid-cols-3 gap-4">
          {[
            { n: "+5000", l: "بوكيه سعيد" },
            { n: "+1200", l: "عميلة سعيدة" },
            { n: "4.9", l: "تقييم عملائنا" },
          ].map(({ n, l }) => (
            <div key={l}>
              <p className="font-heading text-[38px] font-bold text-brand">{n}</p>
              <p className="text-sm font-bold text-muted">{l}</p>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-[560px] leading-[1.9] text-muted">
          زورينا في {STORE.address}، أو اطلبي أونلاين وسيصلك الورد حتى باب
          البيت في نفس اليوم.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand px-8 py-3 font-bold text-white transition-colors hover:bg-brand-dark"
        >
          تسوقي البوكيهات
          <ArrowLeftIcon className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}
