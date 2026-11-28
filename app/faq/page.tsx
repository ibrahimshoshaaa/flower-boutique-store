import type { Metadata } from "next";
import Link from "next/link";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "الأسئلة الشائعة",
  description:
    "إجابات عن أكثر الأسئلة شيوعًا في شو فلورست — التوصيل، رسوم الشحن، الدفع عند الاستلام، البوكيهات المخصصة، وتتبع الطلب.",
};

export default function FaqPage() {
  return (
    <div>
      <section className="px-6 py-12 md:px-14">
        <div className="mx-auto max-w-[760px]">
          <h1 className="text-center font-heading text-[42px] font-bold leading-tight">
            الأسئلة <span className="text-brand">الشائعة</span>
          </h1>
          <p className="mx-auto mt-4 max-w-[560px] text-center leading-[1.95] text-muted">
            جمعنا لك إجابات أكثر الأسئلة التي تصلنا عن التوصيل والدفع
            والبوكيهات المخصصة. وإن لم تجدي إجابتك هنا، تواصلي معنا وسنساعدك
            بكل سرور.
          </p>
          <div className="mt-10">
            <FaqAccordion />
          </div>
          <p className="mt-10 text-center leading-[1.9] text-muted">
            لم تجدي إجابتك؟{" "}
            <Link href="/contact" className="font-bold text-brand hover:underline">
              تواصلي معنا
            </Link>{" "}
            وسنرد عليك في أقرب وقت.
          </p>
        </div>
      </section>
    </div>
  );
}
