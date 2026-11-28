import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/lib/data";
import { NewsletterForm, ProductCarousel, Testimonials } from "@/components/HomeSections";
import {
  ArrowLeftIcon,
  CalendarIcon,
  DiamondIcon,
  FlowerIcon,
  GiftIcon,
  HeadsetIcon,
  HeartIcon,
  MailIcon,
  ShieldIcon,
  SmileIcon,
  TruckIcon,
} from "@/components/Icons";

export const metadata: Metadata = {
  title: "شو فلورست | ورود جميلة لكل لحظة مميزة",
};

function SectionHead({
  title,
  accent,
  sub,
}: {
  title: string;
  accent: string;
  sub: string;
}) {
  return (
    <div className="mb-9 text-center">
      <h2 className="font-heading text-[38px] font-bold leading-tight md:text-[42px]">
        {title} <span className="text-brand">{accent}</span>
      </h2>
      <p className="mt-1 text-[15px] text-muted">{sub}</p>
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="grid grid-cols-[1fr_1.25fr] items-center gap-4 px-4 py-8 md:grid-cols-2 md:gap-10 md:px-14 md:py-12">
        <div>
          <span className="text-[10px] font-bold tracking-[1px] text-muted md:text-xs md:tracking-[2px]">
            ورود طازجة… انطباعات تدوم.
          </span>
          <h1 className="mt-2 font-heading text-[36px] font-bold leading-[1.15] md:mt-3 md:text-[60px] md:leading-[1.15]">
            شو <span className="text-brand">فلورست</span>
          </h1>
          <p className="mt-2 text-[14px] font-medium md:text-[19px]">
            ورود جميلة لكل لحظة مميزة
          </p>
          <Link
            href="/shop"
            className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-brand px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-brand-dark md:mt-6 md:gap-2 md:px-7 md:py-3 md:text-base"
          >
            تسوقي المجموعة
            <ArrowLeftIcon className="h-4 w-4" />
          </Link>
        </div>
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-blush-bg">
          <Image
            src="/images/hero.jpg"
            alt="بوكيه ورد وردي فاخر"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
            priority
          />
        </div>
      </section>

      {/* ---------- Trust strip ---------- */}
      <div className="grid grid-cols-4 bg-forest px-2 py-4 text-center text-white md:px-14 md:py-7">
        {[
          { Icon: TruckIcon, b: "شحن مجاني", s: "فوق 750 جنيه" },
          { Icon: ShieldIcon, b: "دفع آمن", s: "آمن 100%" },
          { Icon: HeartIcon, b: "ورود طازجة", s: "تقطف يوم بيوم" },
          { Icon: HeadsetIcon, b: "دعم 24/7", s: "موجودين دايمًا" },
        ].map(({ Icon, b, s }) => (
          <div key={b} className="px-1 py-2">
            <Icon className="mx-auto mb-1 h-4 w-4 md:mb-2 md:h-7 md:w-7" />
            <b className="block text-[10px] leading-snug md:text-sm">{b}</b>
            <span className="block text-[9px] leading-snug text-white/70 md:text-xs">{s}</span>
          </div>
        ))}
      </div>

      {/* ---------- Popular bouquets ---------- */}
      <section className="px-6 py-14 md:px-14">
        <SectionHead title="أشهر" accent="البوكيهات" sub="مختارة بحب، ومصممة لتُبهر." />
        <ProductCarousel />
      </section>

      {/* ---------- Wide banner ---------- */}
      <div className="mx-6 grid grid-cols-[1.15fr_1fr] overflow-hidden rounded-[20px] bg-forest text-white md:mx-14">
        <div className="px-4 py-6 md:px-10 md:py-11">
          <h2 className="font-heading text-[26px] font-bold leading-[1.3] md:text-[36px]">
            اجعلي لحظاتك
            <br />
            أكثر تميزًا
          </h2>
          <p className="mb-4 mt-2 text-[12px] text-white/75 md:mb-5 md:text-base">مع تنسيقاتنا الراقية من الورد.</p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-brand-dark md:gap-2 md:px-6 md:py-3 md:text-sm"
          >
            تسوقي الآن
            <ArrowLeftIcon className="h-4 w-4" />
          </Link>
        </div>
        <div className="relative min-h-[180px] overflow-hidden md:h-auto">
          <Image
            src="/images/rose-vase.jpg"
            alt="وردة وردية في مزهرية"
            fill
            sizes="(max-width: 768px) 100vw, 40vw"
            className="origin-[35%_15%] scale-[1.8] object-cover md:scale-100"
          />
        </div>
      </div>

      {/* ---------- Why choose us ---------- */}
      <section className="px-6 py-14 md:px-14">
        <SectionHead title="لماذا" accent="تختارينا؟" sub="لأنك تستحقين الأفضل." />
        <div className="grid grid-cols-4 gap-3 text-center md:gap-6">
          {[
            { Icon: DiamondIcon, label: "ورود بجودة فاخرة" },
            { Icon: GiftIcon, label: "تغليف أنيق" },
            { Icon: HeartIcon, label: "توصيل في الوقت" },
            { Icon: SmileIcon, label: "سعادة عملائنا" },
          ].map(({ Icon, label }) => (
            <div key={label}>
              <span className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-blush-bg md:mb-3 md:h-16 md:w-16">
                <Icon className="h-5 w-5 text-brand md:h-7 md:w-7" />
              </span>
              <b className="text-[11px] leading-snug md:text-[15px]">{label}</b>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Newsletter ---------- */}
      <div className="mx-6 flex flex-col items-center gap-5 rounded-[18px] bg-gradient-to-l from-[#f06292] to-[#ec407a] px-6 py-7 text-white md:mx-14 md:flex-row md:px-8">
        <MailIcon className="h-9 w-9 shrink-0" />
        <div className="text-center md:text-right">
          <h3 className="font-heading text-[22px] font-bold">انضمي لعائلة الورد</h3>
          <p className="text-[13px] text-white/85">
            احصلي على عروض حصرية وإلهام من عالم الورد.
          </p>
        </div>
        <div className="flex w-full justify-center md:justify-start">
          <NewsletterForm />
        </div>
      </div>

      {/* ---------- Services ---------- */}
      <section className="px-6 py-14 md:px-14">
        <SectionHead title="" accent="خدماتنا" sub="ورود مدروسة لكل مناسبة." />
        <div className="grid grid-cols-4 gap-3 text-center md:gap-6">
          {[
            { Icon: CalendarIcon, label: "توصيل في نفس اليوم" },
            { Icon: FlowerIcon, label: "تنسيقات مخصصة" },
            { Icon: GiftIcon, label: "هدايا الشركات" },
            { Icon: HeartIcon, label: "ورود المناسبات الخاصة" },
          ].map(({ Icon, label }) => (
            <div key={label}>
              <span className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-blush-bg md:mb-3 md:h-16 md:w-16">
                <Icon className="h-5 w-5 text-brand md:h-7 md:w-7" />
              </span>
              <b className="text-[11px] leading-snug md:text-[15px] md:leading-relaxed">{label}</b>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- About ---------- */}
      <section className="grid grid-cols-2 items-center gap-4 px-6 pb-14 md:gap-10 md:px-14">
        <div className="relative aspect-[4/3.4] overflow-hidden rounded-2xl bg-blush-bg">
          <Image
            src="/images/about.jpg"
            alt="بائعة ورد تحمل بوكيه"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div>
          <h2 className="font-heading text-[22px] font-bold leading-tight md:text-[36px]">
            عن <span className="text-brand">شو فلورست</span>
          </h2>
          <p className="mb-4 mt-2 text-[12px] leading-[1.9] text-muted md:mb-6 md:mt-3 md:text-base">
            شو فلورست أكثر من مجرد محل ورد. نحن هنا لنضيف الجمال
            والأناقة لحياتك بتصاميم ورد مذهلة، نصنعها بحب لكل مناسباتك.
          </p>
          <Link
            href="/about"
            className="inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-brand-dark md:gap-2 md:px-6 md:py-3 md:text-sm"
          >
            اعرفي المزيد
            <ArrowLeftIcon className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* ---------- Testimonials ---------- */}
      <section className="bg-forest px-6 py-14 text-white md:px-14">
        <div className="mb-9 text-center">
          <h2 className="font-heading text-[36px] font-bold leading-tight">
            ماذا يقول <span className="text-brand">عملاؤنا</span>
          </h2>
          <p className="mt-1 text-[15px] text-white/70">كلمات حقيقية. سعادة حقيقية.</p>
        </div>
        <Testimonials />
      </section>

      {/* ---------- Blog preview ---------- */}
      <section className="px-6 py-14 md:px-14">
        <SectionHead title="من" accent="مدونتنا" sub="نصائح للعناية بالورد وأحدث الصيحات." />
        <div className="grid grid-cols-3 gap-3 sm:gap-6">
          {blogPosts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group">
              <div className="relative aspect-[16/11] overflow-hidden rounded-2xl bg-blush-bg">
                <Image
                  src={post.image}
                  alt={post.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-2 font-heading text-[12px] font-bold leading-snug sm:mt-3 sm:text-[18px] sm:leading-relaxed">
                {post.title}
              </h3>
              <span className="mt-1 block text-[10px] font-bold text-brand sm:text-[13px]">
                اقرئي المزيد ←
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------- CTA banner ---------- */}
      <div className="mx-6 mb-14 grid grid-cols-[1.2fr_1fr] overflow-hidden rounded-[20px] bg-[#fbd9e6] md:mx-14">
        <div className="px-4 py-6 md:px-10 md:py-11">
          <h2 className="font-heading text-[22px] font-bold leading-[1.3] md:text-[36px]">
            أضيفي الجمال <span className="text-brand">لبيتك</span>
          </h2>
          <p className="mb-4 mt-2 text-[12px] text-[#7a5563] md:mb-5 md:text-base">تسوقي الآن واجعلي أحدهم يبتسم.</p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 rounded-full bg-forest px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-forest-2 md:gap-2 md:px-6 md:py-3 md:text-sm"
          >
            تسوقي الآن
            <ArrowLeftIcon className="h-4 w-4" />
          </Link>
        </div>
        <div className="relative min-h-[160px] md:h-auto">
          <Image
            src="/images/gift-box.jpg"
            alt="علبة هدية وردية مع الورد"
            fill
            sizes="(max-width: 768px) 100vw, 40vw"
            className="object-cover"
          />
        </div>
      </div>
    </>
  );
}
