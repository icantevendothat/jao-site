'use client';

import { useState } from 'react';
import Link from 'next/link';
import { PRODUCTS } from '@/data/products';

export default function ShopPage() {
  const [viewMode, setViewMode] = useState<'flats' | 'details'>('flats');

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

      {/* 4-Column Product Grid */}
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 md:grid-cols-4">
        {PRODUCTS.map((product) => (
          <Link
            key={product.id}
            href={`/shop/${product.slug}`}
            className="group flex flex-col items-center"
          >
            <div className="aspect-square w-full overflow-hidden bg-neutral-50">
              <img
                src={viewMode === 'flats' ? product.flatImage : product.detailImages[0]}
                alt={product.name}
                className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <span className="mt-3 text-[11px] tracking-wider uppercase">{product.name}</span>
            <span className="text-[11px] text-neutral-500">{product.price}</span>
          </Link>
        ))}
      </div>
    </main>
  );
}