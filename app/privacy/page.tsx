import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "سياسة الخصوصية",
  description:
    "كيف نتعامل مع بياناتك في شو فلورست — ما الذي نجمعه، وأين يُحفظ، وكيف تطلبين حذفه.",
};

const SECTIONS: Array<{ t: string; d: string[] }> = [
  {
    t: "البيانات التي نجمعها",
    d: [
      "عند إتمام طلبك نجمع فقط ما نحتاجه للتوصيل: الاسم، رقم الهاتف، وعنوان التوصيل، إضافة إلى تفاصيل الطلب نفسه.",
      "لا نطلب منك إنشاء حساب، ولا نجمع بيانات بطاقات بنكية لأن الدفع نقدًا عند الاستلام فقط.",
    ],
  },
  {
    t: "أين تُحفظ بياناتك",
    d: [
      "سلة التسوق وطلباتك تُحفظ في متصفحك على جهازك الخاص (localStorage)، ولا تُرسل إلى أي خادم خارجي.",
      "بيانات الطلب التي تزودينا بها تُستخدم فقط لتجهيز طلبك وتوصيله، وتُحفظ لدينا للرجوع إليها عند الحاجة.",
    ],
  },
  {
    t: "كيف نستخدم بياناتك",
    d: [
      "تجهيز طلبك وتوصيله إلى عنوانك.",
      "التواصل معك بخصوص طلبك، مثل تأكيد الطلب أو إبلاغك بحالته.",
      "الرد على استفساراتك وطلبات الإرجاع والاستبدال.",
    ],
  },
  {
    t: "مشاركة البيانات",
    d: [
      "لا نبيع بياناتك ولا نشاركها مع أي طرف ثالث لأغراض تسويقية.",
      "قد نشارك اسمك وعنوانك وهاتفك مع مندوب التوصيل فقط، وبقدر ما يلزم لإتمام التوصيل.",
    ],
  },
  {
    t: "حذف بياناتك",
    d: [
      "يمكنك في أي وقت طلب حذف بياناتك من سجلاتنا بالتواصل معنا من صفحة تواصل معنا أو على بريدنا hello@shoflorist.com، وسننفذ طلبك خلال 7 أيام عمل.",
      "يمكنك أيضًا مسح بيانات السلة والطلبات المحفوظة في متصفحك من إعدادات المتصفح في أي وقت.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <div>
      <section className="px-6 py-12 md:px-14">
        <div className="mx-auto max-w-[760px]">
          <h1 className="text-center font-heading text-[42px] font-bold leading-tight">
            سياسة <span className="text-brand">الخصوصية</span>
          </h1>
          <p className="mx-auto mt-4 max-w-[560px] text-center leading-[1.95] text-muted">
            خصوصيتك تهمنا. هذه الصفحة توضح ببساطة ما الذي نجمعه من بياناتك،
            ولماذا، وكيف تحافظين على التحكم فيها.
          </p>
          <div className="mt-10 space-y-8">
            {SECTIONS.map((s) => (
              <div key={s.t}>
                <h2 className="font-heading text-[24px] font-bold">{s.t}</h2>
                <ul className="mt-3 space-y-2">
                  {s.d.map((line) => (
                    <li key={line} className="leading-[1.9] text-muted">
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-10 text-center leading-[1.9] text-muted">
            لأي سؤال عن خصوصيتك،{" "}
            <Link href="/contact" className="font-bold text-brand hover:underline">
              تواصلي معنا
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
