"use client";

import { useState } from "react";
import { CheckIcon } from "./Icons";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 3) {
      setError("من فضلك أدخلي اسمك");
      return;
    }
    if (message.trim().length < 10) {
      setError("من فضلك اكتبي رسالتك (10 أحرف على الأقل)");
      return;
    }
    setError("");
    setDone(true);
  };

  if (done) {
    return (
      <div className="flex flex-col items-center rounded-2xl bg-blush-bg px-6 py-12 text-center">
        <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white">
          <CheckIcon className="h-8 w-8 text-brand" />
        </span>
        <h2 className="font-heading text-2xl font-bold">وصلت رسالتك، شكرًا لك!</h2>
        <p className="mt-2 max-w-[420px] leading-relaxed text-muted">
          سنرد عليك في أقرب وقت خلال ساعات العمل. يمكنك أيضًا مراسلتنا مباشرة
          على واتساب.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-4">
      <div>
        <label htmlFor="c-name" className="mb-1.5 block text-sm font-bold">
          الاسم
        </label>
        <input
          id="c-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="اسمك الكريم"
          className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-[15px] outline-none focus:border-brand"
        />
      </div>
      <div>
        <label htmlFor="c-phone" className="mb-1.5 block text-sm font-bold">
          رقم الهاتف (اختياري)
        </label>
        <input
          id="c-phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value.replace(/[^\d]/g, ""))}
          placeholder="01xxxxxxxxx"
          inputMode="tel"
          dir="ltr"
          className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-[15px] outline-none focus:border-brand"
        />
      </div>
      <div>
        <label htmlFor="c-message" className="mb-1.5 block text-sm font-bold">
          رسالتك
        </label>
        <textarea
          id="c-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="اكتبي استفسارك أو طلبك الخاص…"
          rows={5}
          className="w-full resize-none rounded-xl border border-black/10 bg-white px-4 py-3 text-[15px] outline-none focus:border-brand"
        />
      </div>
      {error && <p className="text-sm font-medium text-red-600">{error}</p>}
      <button
        type="submit"
        className="rounded-full bg-brand py-3.5 font-bold text-white transition-colors hover:bg-brand-dark"
      >
        إرسال الرسالة
      </button>
    </form>
  );
}
