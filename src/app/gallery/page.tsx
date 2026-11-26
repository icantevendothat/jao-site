import Link from 'next/link';
import { GALLERY_ITEMS, type GalleryItem } from '@/data/products';

function GalleryCard({ item }: { item: GalleryItem }) {
  return (
    <Link
      href={`/shop/${item.taggedProductSlug}`}
      className="group relative block aspect-[4/5] w-full shrink-0 overflow-hidden bg-neutral-900"
    >
      <img
        src={item.image}
        alt={item.caption}
        className="h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-90"
      />
      <span className="absolute bottom-4 left-4 bg-white/75 px-3 py-1 text-[10px] tracking-widest text-white uppercase opacity-0 transition-opacity group-hover:opacity-100">
        VIEW ITEM →
      </span>
    </Link>
  );
}

export default function GalleryPage() {
  const leftSource = GALLERY_ITEMS.filter((_, index) => index % 2 === 0);
  const rightSource = GALLERY_ITEMS.filter((_, index) => index % 2 === 1);

  const leftList = leftSource.length > 0 ? leftSource : GALLERY_ITEMS;
  const rightList = rightSource.length > 0 ? rightSource : GALLERY_ITEMS;

  // Duplicate each list so the vertical loop wraps seamlessly
  const leftColumn = [...leftList, ...leftList];
  const rightColumn = [...rightList, ...rightList];

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-white-900 text-white">
      {/* Floating Top Bar */}
      <header className="pointer-events-none fixed top-0 right-0 left-0 z-20 flex items-center justify-between p-6 text-xs tracking-widest uppercase">
        <Link
          href="/"
          className="pointer-events-auto bg-white/75 px-3 py-2 backdrop-blur-xs hover:bg-black"
        >
          ←
        </Link>
        <span className="bg-white/75 px-3 py-2 backdrop-blur-xs">GALLERY</span>
        <Link
          href="/shop"
          className="pointer-events-auto bg-white/75 px-3 py-2 backdrop-blur-xs hover:bg-black"
        >
          SHOP
        </Link>
      </header>

      {/* Two Side-by-Side Opposite Scrolling Columns */}
      <div className="grid h-full w-full grid-cols-1 md:grid-cols-2">
        {/* Left Column: Scrolls Up */}
        <div className="h-full overflow-hidden">
          <div className="animate-scroll-up flex flex-col">
            {leftColumn.map((item, index) => (
              <GalleryCard key={`left-${item.id}-${index}`} item={item} />
            ))}
          </div>
        </div>

        {/* Right Column: Scrolls Down */}
        <div className="hidden h-full overflow-hidden md:block">
          <div className="animate-scroll-down flex flex-col">
            {rightColumn.map((item, index) => (
              <GalleryCard key={`right-${item.id}-${index}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}