import Link from 'next/link';
import { GALLERY_ITEMS, type GalleryItem } from '@/data/products';

function GalleryCard({
  item,
  mobile = false,
}: {
  item: GalleryItem;
  mobile?: boolean;
}) {
  return (
    <Link
      href={`/shop/${item.taggedProductSlug}`}
      className={`group relative block shrink-0 overflow-hidden bg-neutral-900 ${
        mobile ? 'h-full aspect-[4/5] snap-center' : 'aspect-[4/5] w-full'
      }`}
    >
      <img
        src={item.image}
        alt={item.caption}
        className="h-full w-full object-cover transition-opacity duration-700 group-hover:opacity-90"
      />
      <span className="absolute bottom-4 left-4 bg-white/80 px-3 py-1 text-[10px] tracking-widest text-neutral-900 uppercase opacity-0 transition-opacity group-hover:opacity-100">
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

  const topRow = [...leftList, ...leftList];
  const bottomRow = [...rightList, ...rightList];

  // Duplicate each list so the desktop vertical loop wraps seamlessly
  const leftColumn = [...leftList, ...leftList];
  const rightColumn = [...rightList, ...rightList];

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-neutral-900 text-neutral-900">
      {/* Floating Top Bar */}
      <header className="pointer-events-none fixed top-0 right-0 left-0 z-20 flex items-center justify-between p-4 text-xs tracking-widest uppercase md:p-6">
        <Link
          href="/"
          className="pointer-events-auto bg-white/75 px-3 py-2 backdrop-blur-xs transition-colors hover:bg-black hover:text-white"
        >
          ←
        </Link>
        <span className="bg-white/75 px-3 py-2 backdrop-blur-xs">GALLERY</span>
        <Link
          href="/shop"
          className="pointer-events-auto bg-white/75 px-3 py-2 backdrop-blur-xs transition-colors hover:bg-black hover:text-white"
        >
          SHOP
        </Link>
      </header>

      {/* MOBILE: Top & Bottom Horizontal Scrolling Rows */}


<div className="flex h-full w-full flex-col md:hidden">
  <div className="h-1/2 w-full overflow-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
    <div className="animate-scroll-left flex h-full w-max flex-row hover:[animation-play-state:paused]">
      {topRow.map((item, index) => (
        <GalleryCard key={`top-${item.id}-${index}`} item={item} mobile />
      ))}
    </div>
  </div>

  <div className="h-1/2 w-full overflow-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
    <div className="animate-scroll-right flex h-full w-max flex-row hover:[animation-play-state:paused]">
      {bottomRow.map((item, index) => (
        <GalleryCard key={`bottom-${item.id}-${index}`} item={item} mobile />
      ))}
    </div>
  </div>
</div>

      {/* DESKTOP: Two Side-by-Side Opposite Vertical Scrolling Columns */}
      <div className="hidden h-full w-full grid-cols-2 md:grid">
        {/* Left Column: Scrolls Up */}
        <div className="h-full overflow-hidden">
          <div className="animate-scroll-up flex flex-col">
            {leftColumn.map((item, index) => (
              <GalleryCard key={`left-${item.id}-${index}`} item={item} />
            ))}
          </div>
        </div>

        {/* Right Column: Scrolls Down */}
        <div className="h-full overflow-hidden">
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
