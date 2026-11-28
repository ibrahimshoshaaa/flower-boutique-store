import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, getPost } from "@/lib/data";
import { ArrowLeftIcon } from "@/components/Icons";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "المقال غير موجود" };
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const others = blogPosts.filter((p) => p.slug !== post.slug);

  return (
    <div className="mx-auto max-w-[760px] px-6 py-12 md:px-10">
      <Link
        href="/blog"
        className="mb-6 inline-flex items-center gap-2 text-sm font-bold text-brand hover:text-brand-dark"
      >
        <ArrowLeftIcon className="h-4 w-4" />
        كل المقالات
      </Link>
      <p className="text-sm font-bold text-brand">{post.date}</p>
      <h1 className="mt-2 font-heading text-[36px] font-bold leading-[1.35] md:text-[42px]">
        {post.title}
      </h1>
      <div className="relative mt-7 aspect-[16/9] overflow-hidden rounded-2xl bg-blush-bg">
        <Image
          src={post.image}
          alt={post.alt}
          fill
          sizes="(max-width: 768px) 100vw, 760px"
          className="object-cover"
          priority
        />
      </div>
      <div className="mt-8 flex flex-col gap-5 text-[17px] leading-[2] text-ink/85">
        {post.content.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      <div className="mt-12 rounded-2xl bg-blush-bg px-6 py-7 text-center">
        <h2 className="font-heading text-2xl font-bold">
          أعجبك المقال؟ <span className="text-brand">اهدي من تحبين وردًا</span>
        </h2>
        <p className="mt-1 text-sm text-muted">
          تصفحي البوكيهات واختاري ما يناسب مناسبتك القادمة.
        </p>
        <Link
          href="/shop"
          className="mt-4 inline-flex rounded-full bg-brand px-8 py-3 font-bold text-white transition-colors hover:bg-brand-dark"
        >
          تسوقي الآن
        </Link>
      </div>

      <div className="mt-12">
        <h2 className="mb-5 font-heading text-2xl font-bold">مقالات أخرى</h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {others.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="group flex gap-4">
              <span className="relative h-24 w-28 shrink-0 overflow-hidden rounded-xl bg-blush-bg">
                <Image
                  src={p.image}
                  alt={p.alt}
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              </span>
              <span>
                <span className="block text-xs font-bold text-brand">{p.date}</span>
                <span className="mt-1 block font-heading text-[17px] font-bold leading-relaxed group-hover:text-brand">
                  {p.title}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
