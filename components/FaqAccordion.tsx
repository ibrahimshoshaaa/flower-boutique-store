"use client";

import { useState } from "react";
import { ChevronLeftIcon } from "./Icons";

export const FAQS: Array<{ q: string; a: string }> = [
  {
    q: "كم يستغرق التوصيل؟",
    a: "داخل القاهرة والجيزة نوصل في نفس اليوم للطلبات التي تتم قبل الساعة 2 ظهرًا، وباقي الطلبات توصل في اليوم التالي. أما باقي المحافظات فنوصل خلال يوم إلى يومين عمل.",
  },
  {
    q: "كم رسوم الشحن؟",
    a: "الشحن مجاني للطلبات فوق 750 جنيه، وأي طلب أقل من ذلك رسوم الشحن 50 جنيه فقط، وتظهر الرسوم بوضوح في السلة قبل إتمام الطلب.",
  },
  {
    q: "ما هي طرق الدفع المتاحة؟",
    a: "الدفع نقدًا عند الاستلام فقط. تدفعين عند وصول البوكيه لباب البيت، ولا نطلب أي دفع مقدم أونلاين.",
  },
  {
    q: "هل يمكنني طلب بوكيه مخصص؟",
    a: "نعم بالتأكيد. تواصلي معنا من صفحة تواصل معنا وأخبرينا بالألوان والزهور المفضلة والمناسبة، وسنجهز لك بوكيهًا خاصًا بك وحدك.",
  },
  {
    q: "كيف أتتبع طلبي؟",
    a: "بعد تأكيد طلبك ستحصلين على كود تتبع بصيغة F-XXXX-XXXX. أدخلي الكود في صفحة تتبع الطلب وستعرفين حالة طلبك خطوة بخطوة.",
  },
  {
    q: "هل يمكنني تعديل طلبي أو إلغاؤه؟",
    a: "نعم، يمكنك التعديل أو الإلغاء قبل تجهيز البوكيه وشحنه. تواصلي معنا في أقرب وقت، وبعد خروج الطلب للتوصيل لا يمكن تعديله أو إلغاؤه.",
  },
  {
    q: "ما هي أفضل المناسبات لإهداء الورد؟",
    a: "الورد يناسب كل المناسبات: أعياد الميلاد، الزفاف والخطوبة، التهاني بالنجاح، الاعتذار، زيارة المريض، أو حتى دون مناسبة — فأجمل الهدايا هي التي تأتي دون سبب.",
  },
  {
    q: "هل الورد طازج؟ وهل يوجد ضمان؟",
    a: "نعم، نختار ورودنا كل صباح من أفضل المزارع وتُقطف يوم بيوم. وإذا وصل البوكيه تالفًا أو مختلفًا عن طلبك، نستبدله لك أو نرد لك المبلغ خلال 24 ساعة من الاستلام.",
  },
];

export default function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {FAQS.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={item.q}
            className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm"
          >
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-6 py-4 text-right"
            >
              <span className="text-[16px] font-bold">{item.q}</span>
              <ChevronLeftIcon
                className={`h-5 w-5 shrink-0 text-brand transition-transform duration-300 ${
                  isOpen ? "-rotate-90" : ""
                }`}
              />
            </button>
            {isOpen && (
              <p className="border-t border-black/5 px-6 py-4 leading-[1.9] text-muted">
                {item.a}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
