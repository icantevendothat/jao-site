import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="relative h-screen w-screen overflow-hidden bg-black">
      {/* Full-Bleed Background Video */}
      <video
        src="/media/jaofinal.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      />

      <nav
        aria-label="Primary Navigation"
        className="relative z-10 flex h-full w-full items-center justify-center px-4"
      >
        <div className="flex flex-wrap items-center justify-center gap-3 md:gap-3">
          <Link
            href="/shop"
            className="bg-white/75 px-5 py-2 text-[11px] font-medium tracking-[0.15em] text-white uppercase backdrop-blur-xs transition-colors hover:bg-white"
          >
            SHOP
          </Link>
          <Link
            href="/gallery"
            className="bg-white/75 px-5 py-2 text-[11px] font-medium tracking-[0.15em] text-white uppercase backdrop-blur-xs transition-colors hover:bg-white"
          >
            GALLERY
          </Link>
          <Link
            href="/info"
            className="bg-white/75 px-5 py-2 text-[11px] font-medium tracking-[0.15em] text-white uppercase backdrop-blur-xs transition-colors hover:bg-white"
          >
            INFO &amp; CONTACT
          </Link>
        </div>
      </nav>
    </main>
  );
}