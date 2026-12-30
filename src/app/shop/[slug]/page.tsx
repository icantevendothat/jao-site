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
    <main className="relative grid min-h-screen w-full grid-cols-1 overflow-x-hidden md:grid-cols-2">
      {/* Top-Left Back Button */}
      <Link
        href="/shop"
        aria-label="Back to Shop"
        className="fixed top-4 left-4 z-30 bg-[#d9d9d9] px-4 py-1.5 text-xs text-white transition-colors hover:bg-neutral-400 md:top-6 md:left-6 md:px-5"
      >
        ←
      </Link>

      {/* LEFT HALF (Desktop) / TOP SWIPEABLE HERO (Mobile): Pure White + Flat Images */}
      <section className="relative flex w-full flex-row items-center gap-6 overflow-x-auto bg-white px-6 pt-16 pb-8 snap-x snap-mandatory md:min-h-screen md:flex-col md:justify-center md:gap-8 md:overflow-visible md:p-10">
        {product.flatImages.map((img, idx) => (
          <div
            key={idx}
            className="flex w-full shrink-0 snap-center items-center justify-center md:w-auto md:shrink"
          >
            <img
              src={img}
              alt={`${product.name} flat ${idx + 1}`}
              className="max-h-[52vh] w-auto object-contain md:max-h-[72vh]"
            />
          </div>
        ))}
      </section>

      {/* RIGHT HALF (Desktop) / BOTTOM SECTION (Mobile): Medium Neutral Grey + Detail Shots */}
      <section className="relative flex flex-col justify-start bg-[#787878] px-6 pt-8 pb-16 md:min-h-screen md:items-end md:justify-center md:p-10 md:pr-[16%]">
        {/* Mobile-only Controls (right-aligned on the grey background) */}
        <div className="mb-8 flex w-full flex-col items-end gap-3 text-[10px] tracking-[0.12em] uppercase md:hidden">
          {/* Group: Product Title + CUSTOMIZE */}
          <div className="flex flex-col items-end gap-2">
            <div className="bg-[#d6d6d6] px-2.5 py-1.5 text-white">
              {product.name}
            </div>
            <div className="w-fit border border-white/75 px-2.5 py-1 text-white">
              CUSTOMIZE
            </div>
          </div>

          {/* Spaced Customization Options */}
          <div className="mt-2 flex flex-col items-end gap-2">
            <div className="flex flex-wrap justify-end gap-2">
              {(['HARDWARE', 'FABRIC', 'LABEL', 'ACCENT'] as CustomCategory[]).map(
                (category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => cycleOption(category)}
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
            <div className="text-right text-[9px] tracking-widest text-white/90">
              {activeCategory}: {selections[activeCategory]}
            </div>
          </div>

          {/* SIZE at the bottom */}
          <button
            type="button"
            onClick={() => setShowShopDrawer((prev) => !prev)}
            className="mt-1 bg-[#d6d6d6] px-3 py-1.5 text-white transition-colors hover:bg-white hover:text-neutral-900"
          >
            SIZE {showShopDrawer ? '−' : '+'}
          </button>

          {showShopDrawer && (
            <div className="flex w-full flex-col gap-2.5 bg-black/75 p-3 text-white backdrop-blur-xs">
              <div className="flex items-center justify-between gap-4">
                <span>{product.price}</span>
                <div className="flex flex-wrap justify-end gap-1.5">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`border px-2.5 py-1 text-[10px] ${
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
                className="bg-white py-2 text-center text-[10px] font-medium text-black hover:bg-neutral-200"
              >
                {added ? 'ADDED TO BAG ✓' : `ADD TO BAG (${selectedSize})`}
              </button>
            </div>
          )}
        </div>

        {/* Detail Shots: 2-Column Grid on Mobile, Vertical Stack on Desktop */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:flex md:flex-col md:gap-6">
          {product.detailImages.map((img, idx) => (
            <div
              key={idx}
              className="aspect-square w-full overflow-hidden bg-white md:h-40 md:w-40"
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

      {/* DESKTOP CENTER-SEAM FLOATING CONTROLS (Right-aligned along the 50/50 Split) */}
      <div className="pointer-events-none fixed inset-y-0 left-1/2 z-20 hidden -translate-x-full pr-5 flex-col items-end justify-center md:flex">
        <div className="pointer-events-auto flex flex-col items-end gap-2.5 text-[10px] tracking-[0.12em] uppercase">
          {/* 1 & 2. Grouped Product Title + CUSTOMIZE */}
          <div className="flex flex-col items-end gap-2">
            <div className="bg-[#d6d6d6] px-2.5 py-1.5 text-white">
              {product.name}
            </div>
            <div className="border border-white/75 bg-transparent px-2.5 py-1.5 text-white">
              CUSTOMIZE
            </div>
          </div>

          {/* 3. Spaced Customization Pills */}
          <div className="mt-3 flex flex-col items-end gap-2.5">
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
          <div className="mt-1 text-right text-[9px] tracking-widest text-white/80">
            {activeCategory}: {selections[activeCategory]}
          </div>

          {/* 4. SIZE Toggle Pill at the bottom */}
          <button
            type="button"
            onClick={() => setShowShopDrawer((prev) => !prev)}
            className="mt-2 bg-[#d6d6d6] px-2.5 py-1.5 text-white transition-colors hover:bg-white hover:text-neutral-900"
          >
            SIZE {showShopDrawer ? '−' : ''}
          </button>

          {/* Optional Inline Size / Add-to-Cart Drawer when SIZE is clicked */}
          {showShopDrawer && (
            <div className="flex flex-col gap-2 bg-black/75 p-3 text-white backdrop-blur-xs">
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
        </div>
      </div>
    </main>
  );
}
