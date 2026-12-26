import Image from "next/image";
import { LogoMark } from "@/components/brand/LogoMark";
import type { Product } from "@/data/products";

export function ProductVisual({ product }: { product: Product }) {
  if (product.image) {
    return (
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-ink-900">
        <Image
          src={product.image}
          alt={`${product.name} preview`}
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="object-cover"
        />
      </div>
    );
  }
  return (
    <div
      data-tone="dark"
      className="grain beam relative isolate flex aspect-[16/10] items-center justify-center overflow-hidden rounded-xl bg-ink-900"
    >
      <LogoMark tone="silver" className="w-1/2 opacity-30" />
      <span className="absolute bottom-3 left-4 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-subtle">
        {product.category}
      </span>
    </div>
  );
}
