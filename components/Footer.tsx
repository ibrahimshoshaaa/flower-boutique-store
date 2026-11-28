import Link from "next/link";
import { STORE } from "@/lib/data";
import {
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
  PinterestIcon,
  RoseMark,
  YoutubeIcon,
} from "./Icons";

export default function Footer() {
  return (
    <footer className="bg-forest px-6 pb-6 pt-12 text-[#cfe0d4] md:px-14">
      <div className="grid grid-cols-2 gap-9 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Link href="/" className="flex items-center gap-2.5 text-white">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10">
              <RoseMark className="h-7 w-7" />
            </span>
            <span className="font-heading text-[21px] font-bold leading-[1.15]">
              شو
              <br />
              فلورست
            </span>
          </Link>
          <p className="mt-4 text-[13.5px]">ورود اليوم، وسعادة دائمة.</p>
          <div className="mt-4 flex gap-2.5">
            {[
              { label: "فيسبوك", Icon: FacebookIcon },
              { label: "انستجرام", Icon: InstagramIcon },
              { label: "بنترست", Icon: PinterestIcon },
              { label: "يوتيوب", Icon: YoutubeIcon },
            ].map(({ label, Icon }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 transition-colors hover:border-brand hover:text-brand"
              >
                <Icon className="h-[15px] w-[15px]" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-4 text-[15px] font-bold text-white">روابط سريعة</h4>
          <div className="flex flex-col gap-2.5 text-[13.5px]">
            <Link href="/" className="hover:text-white">الرئيسية</Link>
            <Link href="/shop" className="hover:text-white">المتجر</Link>
            <Link href="/about" className="hover:text-white">من نحن</Link>
            <Link href="/blog" className="hover:text-white">المدونة</Link>
            <Link href="/contact" className="hover:text-white">تواصل معنا</Link>
          </div>
        </div>

        <div>
          <h4 className="mb-4 text-[15px] font-bold text-white">خدمة العملاء</h4>
          <div className="flex flex-col gap-2.5 text-[13.5px]">
            <Link href="/track" className="hover:text-white">تتبع الطلب</Link>
            <Link href="/shipping" className="hover:text-white">الشحن والتوصيل</Link>
            <Link href="/returns" className="hover:text-white">الإرجاع والاستبدال</Link>
            <Link href="/faq" className="hover:text-white">الأسئلة الشائعة</Link>
            <Link href="/terms" className="hover:text-white">الشروط والأحكام</Link>
            <Link href="/privacy" className="hover:text-white">سياسة الخصوصية</Link>
          </div>
        </div>

        <div>
          <h4 className="mb-4 text-[15px] font-bold text-white">تواصل معنا</h4>
          <div className="flex flex-col gap-3 text-[13.5px]">
            <a href={`mailto:${STORE.email}`} className="flex items-center gap-2 hover:text-white">
              <MailIcon className="h-4 w-4 shrink-0" />
              <span dir="ltr">{STORE.email}</span>
            </a>
            <a href={`tel:${STORE.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 hover:text-white">
              <PhoneIcon className="h-4 w-4 shrink-0" />
              <span dir="ltr">{STORE.phone}</span>
            </a>
            <span className="flex items-start gap-2">
              <PinIcon className="mt-0.5 h-4 w-4 shrink-0" />
              {STORE.address}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-10 border-t border-white/10 pt-5 text-center text-[12.5px]">
        © 2026 {STORE.name}. جميع الحقوق محفوظة.
      </div>
    </footer>
  );
}
