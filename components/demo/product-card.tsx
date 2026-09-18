import Link from "next/link";

import { DemoImage, Price, QuietBadge } from "@/components/demo/demo-shell";
import type { DemoCatalogItem } from "@/lib/demo/catalog";
import { cn } from "@/lib/utils";

export function ProductCard({
  href,
  product,
  featured = false,
}: {
  href: string;
  product: DemoCatalogItem;
  featured?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group overflow-hidden rounded-3xl border border-foreground/8 bg-card shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg",
        featured && "md:col-span-2 md:grid md:grid-cols-2"
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden bg-muted",
          featured ? "h-64 md:h-full min-h-56" : "h-56"
        )}
      >
        <DemoImage
          src={product.image}
          alt={product.title}
          className="transition duration-500 group-hover:scale-105"
        />
        {product.badge ? (
          <span className="absolute left-3 top-3">
            <QuietBadge>{product.badge}</QuietBadge>
          </span>
        ) : null}
      </div>
      <div className="flex flex-col justify-center space-y-2 p-5">
        <h2 className="font-heading text-xl font-semibold">{product.title}</h2>
        <p className="text-sm leading-relaxed text-foreground/65">
          {product.blurb}
        </p>
        <p className="pt-1 text-lg">
          <Price value={product.price} />
        </p>
      </div>
    </Link>
  );
}
