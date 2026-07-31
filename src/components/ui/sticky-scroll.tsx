import { useEffect } from 'react';
import Lenis from 'lenis';

// Local images distributed across columns
const leftImages = [
  '/img1.jpg',
  '/img2.jpg',
  '/img4.jpg',
  '/img5.jpg',
  '/img6.jpg',
   '/img5.jpg',
   '/img1.jpg',
  '/img2.jpg',
  '/img4.jpg',
  '/img5.jpg',
  
];

const centerImages = [
 
  '/img6.jpg',
   '/img7.jpg',
  '/img2.jpg',
  
];

const rightImages = [
  '/img10.jpg',
  '/img11.jpg',
  '/img3.jpg',
  '/img1.jpg',
  '/img5.jpg',
  '/img4.jpg',
   '/img10.jpg',
  '/img11.jpg',
  '/img3.jpg',
  '/img1.jpg',
];

export default function StickyScroll() {
  // Attach Lenis smooth scroll scoped to this section only,
  // NOT as root (root uses transform which breaks position:sticky)
  useEffect(() => {
    // Only initialize Lenis on desktop/non-touch screens to avoid jitter and lag on mobile devices
    const isMobile = window.innerWidth < 768 || ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
    if (isMobile) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    const id = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="bg-background">

      {/* ── Sticky Intro Banner ─────────────────────────────── */}
      <div className="wrapper">
        <section className="text-white h-[100dvh] w-full bg-background grid place-content-center sticky top-0 z-0 overflow-hidden">
          {/* Gold dot-grid pattern */}
          <div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#E1060030_1px,transparent_1px),linear-gradient(to_bottom,#E1060030_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

          <div className="relative z-10 text-center px-8">
            <span className="text-[10px] tracking-[0.2em] font-sans font-semibold text-primary uppercase block mb-5">
              Our Visual Collection
            </span>
            <h2 className="text-5xl md:text-7xl font-serif font-light text-foreground tracking-tight leading-[120%]">
              A Gallery of<br />
              <span className="italic text-primary">Captured Moments</span><br />
              
            </h2>
          </div>
        </section>
      </div>

      {/* ── 3-Column Sticky Masonry Grid ────────────────────── */}
      {/*
          STICKY MECHANICS:
          - Left / Right columns: normal scroll (tall enough to scroll past center)
          - Center column: `sticky top-0 h-screen` — stays fixed while sides flow past
          - Parent grid MUST have overflow:visible (default) — never overflow:hidden
      */}
      <section className="text-white w-full bg-background relative z-10">
        <div className="grid grid-cols-12 gap-2">

          {/* Left — scrolls normally */}
          <div className="grid gap-2 col-span-4">
            {leftImages.map((src, i) => (
              <figure key={`l${i}`} className="w-full">
                <img
                  src={src}
                  alt={`Studio work ${i + 1}`}
                  className="transition-opacity duration-300 w-full h-36 sm:h-56 md:h-96 align-bottom object-cover rounded-md"
                />
              </figure>
            ))}
          </div>

          {/* Center — sticky! */}
          <div className="sticky top-16 md:top-0 h-[calc(100dvh-4rem)] md:h-screen w-full col-span-4 gap-2 grid grid-rows-3 will-change-transform [transform:translate3d(0,0,0)]">
            {centerImages.map((src, i) => (
              <figure key={`c${i}`} className="w-full h-full">
                <img
                  src={src}
                  alt={`Studio featured ${i + 1}`}
                  className="transition-opacity duration-300 h-full w-full align-bottom object-cover rounded-md"
                />
              </figure>
            ))}
          </div>

          {/* Right — scrolls normally */}
          <div className="grid gap-2 col-span-4">
            {rightImages.map((src, i) => (
              <figure key={`r${i}`} className="w-full">
                <img
                  src={src}
                  alt={`Studio editorial ${i + 1}`}
                  className="transition-opacity duration-300 w-full h-36 sm:h-56 md:h-96 align-bottom object-cover rounded-md"
                />
              </figure>
            ))}
          </div>

        </div>
      </section>

      {/* ── Footer strip ────────────────────────────────────── */}
      <div className="group bg-background relative z-10">
        <h2 className="text-[16vw] translate-y-12 md:translate-y-20 leading-[100%] uppercase font-serif font-semibold text-center bg-gradient-to-r from-[#E10600] to-[#7a0000] bg-clip-text text-transparent transition-all ease-linear select-none">
          Shivam Studio
        </h2>
        <div className="bg-background border-t border-border h-40 relative z-10 grid place-content-center rounded-tl-full rounded-tr-full">
          <span className="text-[9px] tracking-[0.3em] text-primary uppercase font-sans font-semibold">Every frame, a memory preserved.</span>
        </div>
      </div>

    </div>
  );
}
