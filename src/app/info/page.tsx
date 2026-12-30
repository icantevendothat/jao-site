import Link from 'next/link';

export default function InfoPage() {
  return (
    <main className="min-h-screen bg-white p-8 text-neutral-900 overflow-hidden">
      <header className="mb-16 flex items-center justify-between text-xs tracking-widest uppercase">
        <Link href="/">←</Link>
        <span>INFO &amp; CONTACT</span>
        <Link href="/shop">SHOP</Link>
      </header>

      <div className="mx-auto max-w-lg space-y-6 text-xs leading-relaxed tracking-wide">
        <p>Details and stuff.</p>
        <p>
          CONTACT:{' '}
          <a href="mailto:justin@oleary.com" className="underline">
            DEEPFRIEDWEDDINGDRESS@GMAIL.COM
          </a>
        </p>
        <p>
          {' '}
          <a href="https://www.instagram.com/deepfried_weddingdress4/" className="underline">
            @DEEPFRIED_WEDDINGDRESS4
          </a>
        </p>
        <div className="w-full max-w-xs overflow-hidden bg-neutral-900">
          <img
            src="/media/IMG_0241.jpeg"
            alt="tattoo"
            // className="h-auto w-full object-cover"
          />
        </div>
      </div>
    </main>
  );
}