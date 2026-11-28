import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/lib/data";

export const metadata: Metadata = {
  title: "المدونة",
  description: "نصائح للعناية بالورد وأحدث صيحات تنسيقات الزهور من بوتيك الورد الفاخر.",
};

export default function BlogPage() {
  return (
    <div className="px-6 py-12 md:px-14">
      <div className="mb-10 text-center">
        <h1 className="font-heading text-[42px] font-bold leading-tight">
          من <span className="text-brand">مدونتنا</span>
        </h1>
        <p className="mt-1 text-muted">نصائح للعناية بالورد وأحدث الصيحات.</p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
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
            <p className="mt-3 text-xs font-bold text-brand">{post.date}</p>
            <h2 className="mt-1 font-heading text-[21px] font-bold leading-relaxed group-hover:text-brand">
              {post.title}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{post.excerpt}</p>
            <span className="mt-2 block text-[13px] font-bold text-brand">
              اقرئي المزيد ←
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
