import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatPrice, getProduct, products } from "@/lib/data";
import AddToCartBox from "@/components/AddToCartBox";
import ProductCard from "@/components/ProductCard";
import { HeadsetIcon, ShieldIcon, TruckIcon } from "@/components/Icons";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "المنتج غير موجود" };
  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = products
    .filter((p) => p.slug !== product.slug && p.category === product.category)
    .slice(0, 4);
  const relatedList =
    related.length > 0
      ? related
      : products.filter((p) => p.slug !== product.slug).slice(0, 4);

  return (
    <div className="px-6 py-12 md:px-14">
      {/* Breadcrumb */}
      <nav className="mb-8 text-sm text-muted">
        <Link href="/" className="hover:text-brand">
          الرئيسية
        </Link>
        {" / "}
        <Link href="/shop" className="hover:text-brand">
          المتجر
        </Link>
        {" / "}
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-blush-bg">
          <Image
            src={product.image}
            alt={product.alt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
            priority
          />
          {product.badge && (
            <span className="absolute right-4 top-4 rounded-full bg-brand px-4 py-1.5 text-sm font-bold text-white shadow">
              {product.badge}
            </span>
          )}
        </div>

        <div>
          <span className="inline-block rounded-full bg-blush-bg px-4 py-1 text-sm font-bold text-brand">
            {product.category}
          </span>
          <h1 className="mt-4 font-heading text-[38px] font-bold leading-tight">
            {product.name}
          </h1>
          <div className="mt-3 flex items-baseline gap-3">
            <span className="text-[28px] font-bold text-brand">
              {formatPrice(product.price)}
            </span>
            <span className="text-lg text-muted line-through">
              {formatPrice(product.oldPrice)}
            </span>
            <span className="rounded-full bg-forest px-3 py-1 text-xs font-bold text-white">
              وفّري {formatPrice(product.oldPrice - product.price)}
            </span>
          </div>
          <p className="mt-5 leading-[1.9] text-muted">{product.description}</p>

          <div className="mt-7">
            <AddToCartBox product={product} />
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3 border-t border-black/5 pt-6 text-center">
            {[
              { Icon: TruckIcon, label: "شحن مجاني فوق 750 ج.م" },
              { Icon: ShieldIcon, label: "الدفع عند الاستلام" },
              { Icon: HeadsetIcon, label: "توصيل في نفس اليوم" },
            ].map(({ Icon, label }) => (
              <div key={label}>
                <Icon className="mx-auto mb-2 h-6 w-6 text-brand" />
                <span className="text-xs font-medium leading-relaxed">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related products */}
      <div className="mt-16">
        <h2 className="mb-8 text-center font-heading text-[34px] font-bold">
          قد يعجبك <span className="text-brand">أيضًا</span>
        </h2>
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-4">
          {relatedList.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
