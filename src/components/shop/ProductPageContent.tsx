"use client";

import { useEffect, useMemo, useState } from "react";
import { Check } from "@phosphor-icons/react";
import { ProductDetailClient } from "@/components/shop/ProductDetailClient";
import { ProductGallery } from "@/components/shop/ProductGallery";
import type { Product } from "@/types";

interface ProductPageContentProps {
  product: Product;
}

export function ProductPageContent({ product }: ProductPageContentProps) {
  const [variant, setVariant] = useState(product.variants?.[0]?.label ?? "");
  const [imageIndex, setImageIndex] = useState(0);

  const selectedVariant = product.variants?.find((v) => v.label === variant);
  const baseGallery = product.images?.length
    ? product.images
    : [product.image];

  const galleryImages = useMemo(() => {
    const colourPhoto = selectedVariant?.image;
    if (!colourPhoto) return baseGallery;
    // Dedicated colour shot (e.g. red) — show that photo only
    if (!baseGallery.includes(colourPhoto)) return [colourPhoto];
    // Default colour (e.g. white) — keep the full studio gallery
    return baseGallery;
  }, [baseGallery, selectedVariant?.image]);

  // Reset colour when navigating to a different product
  useEffect(() => {
    setImageIndex(0);
    setVariant(product.variants?.[0]?.label ?? "");
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only reset on product change
  }, [product.id]);

  useEffect(() => {
    // Jump to the colour photo when the shopper picks a colour with its own image
    setImageIndex(0);
  }, [selectedVariant?.id]);

  useEffect(() => {
    setImageIndex((prev) =>
      Math.min(prev, Math.max(galleryImages.length - 1, 0))
    );
  }, [galleryImages.length]);

  const displayImage = galleryImages[imageIndex] ?? product.image;

  return (
    <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 min-w-0">
      <div className="min-w-0">
        <ProductGallery
          key={selectedVariant?.id ?? "default"}
          name={product.name}
          image={displayImage}
          images={galleryImages}
          activeIndex={imageIndex}
          onActiveChange={setImageIndex}
        />
        {product.badge && (
          <span className="inline-block mt-4 px-3 py-1.5 bg-brand text-white text-xs font-semibold rounded-full">
            {product.badge}
          </span>
        )}
      </div>

      <div className="min-w-0">
        {product.tagline && (
          <p className="text-brand font-semibold text-sm mb-2">
            {product.tagline}
          </p>
        )}
        <h1 className="text-3xl lg:text-4xl font-bold tracking-tight text-zinc-900">
          {product.name}
        </h1>
        <p className="mt-4 text-zinc-600 leading-relaxed">
          {product.description}
        </p>

        {product.features && product.features.length > 0 && (
          <ul className="mt-6 space-y-2">
            {product.features.map((feature) => (
              <li
                key={feature}
                className="flex items-center gap-2 text-sm text-zinc-700"
              >
                <Check size={16} weight="bold" className="text-brand shrink-0" />
                {feature}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-8 pt-8 border-t border-border">
          <ProductDetailClient
            product={product}
            variant={variant}
            onVariantChange={setVariant}
            displayImage={displayImage}
          />
        </div>
      </div>
    </div>
  );
}
