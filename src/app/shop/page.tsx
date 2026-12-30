'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { PRODUCTS } from '@/data/products';

type ShopBlock = {
  key: string;
  slug: string;
  name: string;
  price: string;
  src: string;
  alt: string;
  kind: 'flat' | 'detail';
};

export default function ShopPage() {
  const [viewMode, setViewMode] = useState<'flats' | 'details'>('flats');

  const blocks = useMemo<ShopBlock[]>(() => {
    return PRODUCTS.flatMap((product): ShopBlock[] => {
      if (viewMode === 'flats') {
        const images = product.flatImages ?? [];
        return images.map((src, idx) => ({
          key: `${product.id}-flat-${idx}`,
          slug: product.slug,
          name: product.name,
          price: product.price,
          src,
          alt: `${product.name} flat ${idx + 1}`,
          kind: 'flat',
        }));
      }
  
      const images = product.detailImages ?? [];
      return images.map((src, idx) => ({
        key: `${product.id}-detail-${idx}`,
        slug: product.slug,
        name: product.name,
        price: product.price,
        src,
        alt: `${product.name} detail ${idx + 1}`,
        kind: 'detail',
      }));
    });
  }, [viewMode]);
  

  return (
    <main className="relative min-h-screen bg-white p-8 text-neutral-900">
      {/* Top Header */}
      <header className="relative z-10 mb-10 flex items-center justify-between text-xs tracking-widest uppercase">
        <Link href="/" className="hover:underline">
          ←
        </Link>
        <span>SHOP</span>
        <Link href="/gallery" className="hover:underline">
          GALLERY
        </Link>
      </header>

      <div className="pointer-events-none fixed inset-0 z-20 flex items-center justify-center px-4">
        <div className="pointer-events-auto flex items-center gap-3 md:gap-4">
          <button
            type="button"
            onClick={() => setViewMode('flats')}
            className={`px-5 py-2 text-[11px] font-medium tracking-[0.15em] uppercase backdrop-blur-xs transition-colors ${
              viewMode === 'flats'
                ? 'bg-black/80 text-white'
                : 'bg-black/40 text-white/80 hover:bg-black/65 hover:text-white'
            }`}
          >
            FLATS
          </button>
          <button
            type="button"
            onClick={() => setViewMode('details')}
            className={`px-5 py-2 text-[11px] font-medium tracking-[0.15em] uppercase backdrop-blur-xs transition-colors ${
              viewMode === 'details'
                ? 'bg-black/80 text-white'
                : 'bg-black/40 text-white/80 hover:bg-black/65 hover:text-white'
            }`}
          >
            DETAILS
          </button>
        </div>
      </div>

      {/* 4-Column Image Block Grid */}
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 md:grid-cols-4">
        {blocks.map((block) => (
          <Link
            key={block.key}
            href={`/shop/${block.slug}`}
            className="group flex flex-col items-center"
          >
            <div className="aspect-square w-full overflow-hidden bg-neutral-50">
              <img
                src={block.src}
                alt={block.alt}
                className={`h-full w-full transition-transform duration-300 group-hover:scale-105 ${
                  block.kind === 'flat' ? 'object-contain' : 'object-cover'
                }`}
              />
            </div>
            <span className="mt-3 text-[11px] tracking-wider uppercase">{block.name}</span>
            <span className="text-[11px] text-neutral-500">{block.price}</span>
          </Link>
        ))}
      </div>
    </main>
  );
}