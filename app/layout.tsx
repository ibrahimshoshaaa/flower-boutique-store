import type { Metadata } from "next";
import { Amiri, Tajawal } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  display: "swap",
});

const tajawal = Tajawal({
  variable: "--font-tajawal",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "بوتيك الورد الفاخر | ورود جميلة لكل لحظة مميزة",
    template: "%s | بوتيك الورد الفاخر",
  },
  description:
    "بوتيك الورد الفاخر — ورود طازجة وفاخرة لكل مناسبة. توصيل في نفس اليوم داخل القاهرة، والدفع عند الاستلام.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${amiri.variable} ${tajawal.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <CartProvider>
          <div className="mx-auto min-h-screen w-full max-w-[1080px] bg-white shadow-[0_0_40px_rgba(233,30,99,0.15)]">
            <Header />
            <main>{children}</main>
            <Footer />
          </div>
        </CartProvider>
      </body>
    </html>
  );
}
