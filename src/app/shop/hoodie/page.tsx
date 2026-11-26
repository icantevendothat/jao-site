'use client';

import { use, useState } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PRODUCTS } from '@/data/products';

type CustomCategory = 'HARDWARE' | 'FABRIC' | 'LABEL' | 'ACCENT';

const CUSTOM_OPTIONS: Record<CustomCategory, string[]> = {
  HARDWARE: ['ANTIQUE BRASS', 'MATTE NICKEL', 'GUNMETAL'],
  FABRIC: ['480GSM TAUPE TERRY', 'WASHED CHARCOAL', 'RAW OLIVE'],
  LABEL: ['RED WOVEN', 'TONAL BLACK', 'RAW CANVAS'],
  ACCENT: ['WOODLAND CAMO', 'DESERT CAMO', 'NO CAMO'],
};

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const product = PRODUCTS.find((p) => p.slug === slug);

  const [selectedSize, setSelectedSize] = useState<string>(product?.sizes[1] ?? 'M');
  const [showShopDrawer, setShowShopDrawer] = useState(false);
  const [activeCategory, setActiveCategory] = useState<CustomCategory>('HARDWARE');
  const [selections, setSelections] = useState<Record<CustomCategory, string>>({
    HARDWARE: 'ANTIQUE BRASS',
    FABRIC: '480GSM TAUPE TERRY',
    LABEL: 'RED WOVEN',
    ACCENT: 'WOODLAND CAMO',
  });
  const [added, setAdded] = useState(false);

  if (!product) notFound();

  const cycleOption = (category: CustomCategory) => {
    setActiveCategory(category);
    const options = CUSTOM_OPTIONS[category];
    const currentIdx = options.indexOf(selections[category]);
    const nextOption = options[(currentIdx + 1) % options.length];
    setSelections((prev) => ({ ...prev, [category]: nextOption }));
  };

  return (
    <main className="relative grid min-h-screen w-screen grid-cols-1 overflow-x-hidden md:grid-cols-2">
      {/* LEFT HALF: Pure White Background + Flat Garment */}
      <section className="relative flex min-h-[60vh] items-center justify-center bg-white p-10 md:min-h-screen">
        {/* Top-Left Back Button */}
        <Link
          href="/shop"
          aria-label="Back to Shop"
          className="absolute top-6 left-6 bg-[#d9d9d9] px-5 py-1.5 text-xs text-white transition-colors hover:bg-neutral-400"
        >
          ←
        </Link>

        {/* Centered Flat Image */}
        <img
          src={product.flatImage}
          alt={product.name}
          className="max-h-[72vh] w-auto object-contain"
        />
      </section>

      {/* RIGHT HALF: Medium Neutral Grey + Vertical Stack of Square Detail Shots */}
      <section className="relative flex min-h-[60vh] items-center justify-center bg-[#787878] p-10 md:min-h-screen md:justify-end md:pr-[16%]">
        <div className="flex flex-row gap-5 md:flex-col md:gap-6">
          {product.detailImages.slice(0, 3).map((img, idx) => (
            <div
              key={idx}
              className="h-28 w-28 overflow-hidden bg-white sm:h-36 sm:w-36 md:h-40 md:w-40"
            >
              <img
                src={img}
                alt={`${product.name} detail ${idx + 1}`}
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      {/* CENTER-SEAM FLOATING CONTROLS (Straddling the 50/50 Split) */}
      <div className="pointer-events-none z-20 flex flex-col items-start justify-center px-8 py-8 md:fixed md:inset-y-0 md:left-1/2 md:-translate-x-[18px] md:px-0 md:py-0">
        <div className="pointer-events-auto flex flex-col items-start gap-2.5 text-[10px] tracking-[0.12em] uppercase">
          {/* 1. Product Title Pill */}
          <div className="bg-[#d6d6d6] px-2.5 py-1.5 text-white">
            {product.name}
          </div>

          {/* 2. SHOP Toggle Pill */}
          <button
            type="button"
            onClick={() => setShowShopDrawer((prev) => !prev)}
            className="bg-[#d6d6d6] px-2.5 py-1.5 text-white transition-colors hover:bg-white hover:text-neutral-900"
          >
            SHOP {showShopDrawer ? '−' : ''}
          </button>

          {/* Optional Inline Size / Add-to-Cart Drawer when SHOP is clicked */}
          {showShopDrawer && (
            <div className="ml-6 flex flex-col gap-2 bg-black/75 p-3 text-white backdrop-blur-xs">
              <div className="flex items-center justify-between gap-4">
                <span>{product.price}</span>
                <div className="flex gap-1">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`border px-1.5 py-0.5 text-[9px] ${
                        selectedSize === size
                          ? 'border-white bg-white text-black'
                          : 'border-white/40 text-white hover:border-white'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setAdded(true);
                  setTimeout(() => setAdded(false), 1800);
                }}
                className="bg-white py-1 text-center text-[9px] font-medium text-black hover:bg-neutral-200"
              >
                {added ? 'ADDED TO BAG ✓' : `ADD TO BAG (${selectedSize})`}
              </button>
            </div>
          )}

          {/* 3. CUSTOMIZE Header Box (Outlined) */}
          <div className="border border-white/75 bg-transparent px-2.5 py-1.5 text-white">
            CUSTOMIZE
          </div>

          {/* 4. Indented Customization Pills */}
          <div className="ml-11 flex flex-col items-end gap-2.5">
            {(['HARDWARE', 'FABRIC', 'LABEL', 'ACCENT'] as CustomCategory[]).map(
              (category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => cycleOption(category)}
                    title={`Click to cycle ${category}: ${selections[category]}`}
                    className={`px-2.5 py-1.5 text-[10px] tracking-[0.12em] uppercase transition-colors ${
                      isActive
                        ? 'border border-white/80 bg-transparent text-white'
                        : 'bg-[#d6d6d6] text-white hover:bg-white hover:text-neutral-900'
                    }`}
                  >
                    {category}
                  </button>
                );
              }
            )}
          </div>

          {/* Active Customization Readout */}
          <div className="mt-1 ml-11 text-[9px] tracking-widest text-white/80">
            {activeCategory}: {selections[activeCategory]}
          </div>
        </div>
      </div>
    </main>
  );
}