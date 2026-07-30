import { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/* ─── Slide data ─────────────────────────────────────────────── */
const slides = [
  {
    id: 0,
    image: '/img6.jpg',
    label: 'PHOTOGRAPHY AGENCY',
    heading: ['Turning Real', 'Moments Into', 'Timeless Art'],
    description:
      'We blend creativity and precision to craft timeless images that preserve emotions, celebrate love, and tell unforgettable stories through every frame.',
  },
  {
    id: 1,
    image: '/img10.jpg',
    label: 'CINEMATIC FILMMAKING',
    heading: ['Every Frame', 'Tells Your', 'Story.'],
    description:
      'From intimate portraits to grand celebrations, our lens captures the soul of every moment with artistic precision and deep emotional resonance.',
  },
  {
    id: 2,
    image: '/img7.jpg',
    label: 'LUXURY PORTRAITS',
    heading: ['Crafted Visuals.', 'Honest', 'Emotions.'],
    description:
      'Award-winning visual storytelling rooted in authenticity. We create images that move, inspire, and endure across generations.',
  },
];

const SLIDE_DURATION = 7; // seconds
const TRANSITION_MS = 900; // lock duration while crossfading

/* ─── Preload all images upfront ────────────────────────────── */
function useImagePreload(srcs: string[]) {
  useEffect(() => {
    srcs.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
}

/* ─── Component ─────────────────────────────────────────────── */
export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  /* Preload all slide images immediately on mount */
  useImagePreload(slides.map((s) => s.image));

  /* Mouse parallax – very light spring */
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 28, damping: 24 });
  const springY = useSpring(rawY, { stiffness: 28, damping: 24 });
  const imgX = useTransform(springX, [-1, 1], [-14, 14]);
  const imgY = useTransform(springY, [-1, 1], [-8, 8]);

  /* Transition guard – prevents stacking animations */
  const changeTo = useCallback((idx: number) => {
    if (transitioning) return;
    setTransitioning(true);
    setCurrent(idx);
    setTimeout(() => setTransitioning(false), TRANSITION_MS);
  }, [transitioning]);

  const prev = () => changeTo((current - 1 + slides.length) % slides.length);
  const next = () => changeTo((current + 1) % slides.length);
  const goTo = (idx: number) => changeTo(idx);

  /* Touch Swipe detection for mobile */
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const touchEndY = useRef<number | null>(null);

  const onTouchStart = (e: React.TouchEvent) => {
    touchEndX.current = null;
    touchEndY.current = null;
    touchStartX.current = e.targetTouches[0].clientX;
    touchStartY.current = e.targetTouches[0].clientY;
  };

  const onTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
    touchEndY.current = e.targetTouches[0].clientY;
  };

  const onTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current || !touchStartY.current || !touchEndY.current) return;
    const diffX = touchStartX.current - touchEndX.current;
    const diffY = touchStartY.current - touchEndY.current;

    // Check if the gesture was primarily horizontal
    if (Math.abs(diffX) > Math.abs(diffY)) {
      const minSwipeDistance = 50; // pixels
      if (diffX > minSwipeDistance) {
        next();
      } else if (diffX < -minSwipeDistance) {
        prev();
      }
    }
  };

  /* Auto-advance */
  const resetTimer = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(
      () => setCurrent((p) => (p + 1) % slides.length),
      SLIDE_DURATION * 1000
    );
  }, []);

  useEffect(() => {
    resetTimer();
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [current, resetTimer]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const r = containerRef.current.getBoundingClientRect();
    rawX.set((e.clientX - r.left - r.width / 2) / (r.width / 2));
    rawY.set((e.clientY - r.top - r.height / 2) / (r.height / 2));
  };

  const slide = slides[current];

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      className="relative w-full h-screen min-h-[600px] overflow-hidden bg-[#111111] select-none touch-pan-y"
      aria-label="Hero slider"
    >

      {/* ── Background: crossfade + Ken Burns ────────────────── */}
      {/*
          PERF: Ken Burns is now a pure CSS keyframe animation applied via
          className. This removes a second Framer Motion animation layer from
          every image, cutting GPU workload in half during transitions.
          
          The outer motion.div handles the opacity crossfade only.
          No transform + opacity combo on the same element.
      */}
      <style>{`
        @keyframes kenburns {
          from { transform: scale(1.02); }
          to   { transform: scale(1.10); }
        }
        @keyframes glow-float {
          0%, 100% { transform: translateY(-14px); opacity: 0.45; }
          50%       { transform: translateY(14px);  opacity: 0.85; }
        }
        @keyframes flare-pulse {
          0%, 100% { opacity: 0; transform: scale(0.8); }
          50%       { opacity: 0.4; transform: scale(1.5); }
        }
        .kb-img {
          animation: kenburns ${SLIDE_DURATION + 2}s linear forwards;
          will-change: transform;
        }
      `}</style>

      <AnimatePresence initial={false}>
        <motion.div
          key={`bg-${current}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.85, ease: 'easeInOut' }}
          className="absolute inset-0"
          style={{ x: imgX, y: imgY }}
        >
          <img
            src={slide.image}
            alt=""
            className="kb-img w-full h-full object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {/* Subtle bottom gradient to highlight control buttons & slider dots */}
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/60 to-transparent z-10 pointer-events-none" />

      {/* ── Ambient glows – CSS-only, zero JS cost ────────────── */}
      {/*
          PERF: Replaced motion.div (Framer Motion JS animations) with pure
          CSS keyframe divs. `filter: blur(60px)` on a JS-animated element
          forces re-compositing every frame. Static CSS animations are batched
          by the browser compositor without touching the main thread.
      */}
      <div className="absolute inset-0 z-[11] pointer-events-none overflow-hidden">
        <div className="absolute rounded-full" style={{ width:420, height:420, left:'4%',  top:'18%', background:'radial-gradient(circle, rgba(225,6,0,0.055) 0%, transparent 70%)', filter:'blur(60px)', animation:'glow-float 7s ease-in-out infinite', animationDelay:'0s' }} />
        <div className="absolute rounded-full" style={{ width:260, height:260, left:'16%', top:'62%', background:'radial-gradient(circle, rgba(225,6,0,0.038) 0%, transparent 70%)', filter:'blur(60px)', animation:'glow-float 9s ease-in-out infinite', animationDelay:'-2.2s' }} />
        <div className="absolute rounded-full" style={{ width:310, height:310, left:'36%', top:'32%', background:'radial-gradient(circle, rgba(225,6,0,0.028) 0%, transparent 70%)', filter:'blur(60px)', animation:'glow-float 11s ease-in-out infinite', animationDelay:'-4.5s' }} />
        <div className="absolute w-2 h-2 rounded-full bg-white" style={{ left:'62%', top:'22%', filter:'blur(3px)', boxShadow:'0 0 24px 8px rgba(255,255,255,0.10)', animation:'flare-pulse 4.5s ease-in-out infinite', animationDelay:'-1.5s' }} />
      </div>

      {/* ── Hero content ──────────────────────────────────────── */}
      <div className="relative z-20 h-full flex flex-col justify-center px-6 sm:px-12 md:px-16 lg:px-24 pt-20 text-center md:text-left items-center md:items-start drop-shadow-[0_4px_12px_rgba(0,0,0,0.65)]">
        <div className="max-w-[680px] w-full flex flex-col items-center md:items-start">
          <AnimatePresence mode="wait">
            <motion.div
              key={`content-${current}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="w-full flex flex-col items-center md:items-start"
            >
              {/* Label */}
              <motion.div
                initial={{ x: -14, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-3 mb-6 justify-center md:justify-start"
              >
                <div className="h-px w-8 bg-[#E10600]" />
                <span className="text-[9px] sm:text-[10px] tracking-[0.28em] text-[#E10600] uppercase font-sans font-semibold">
                  {slide.label}
                </span>
                <div className="h-px w-4 bg-[#E10600]/30" />
              </motion.div>

              {/* Heading lines */}
              <div className="mb-6 sm:mb-8 space-y-1 sm:space-y-2 w-full text-center md:text-left">
                {slide.heading.map((line, i) => (
                  <div key={i} className="overflow-hidden">
                    <motion.h1
                      initial={{ y: '105%' }}
                      animate={{ y: 0 }}
                      transition={{
                        duration: 0.72,
                        delay: 0.14 + i * 0.09,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="text-[26px] xs:text-[32px] sm:text-[44px] md:text-[58px] lg:text-[72px] xl:text-[84px] font-black text-white leading-[0.93] tracking-[-0.035em] uppercase"
                      style={{ fontFamily: '"Geist Variable", sans-serif' }}
                    >
                      {line}
                    </motion.h1>
                  </div>
                ))}
              </div>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.42, ease: 'easeOut' }}
                className="text-[11px] sm:text-[13px] leading-[1.6] sm:leading-[1.75] text-[rgba(255,255,255,0.72)] font-sans font-light max-w-[500px] mb-8 sm:mb-10 text-center md:text-left mx-auto md:mx-0"
              >
                {slide.description}
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.54, ease: 'easeOut' }}
                className="flex flex-col sm:flex-row gap-3.5 sm:gap-4 w-full sm:w-auto items-center justify-center md:justify-start"
              >
                <Link
                  to="/booking"
                  className="px-6 py-3 sm:px-8 sm:py-[14px] bg-white text-[#111111] font-sans text-[11px] tracking-[0.15em] uppercase font-bold rounded-full transition-all duration-300 hover:bg-[#E10600] hover:text-white hover:shadow-[0_0_28px_rgba(225,6,0,0.45)] hover:scale-[1.03] active:scale-[0.97] text-center w-48 sm:w-auto"
                >
                  Book Your Session
                </Link>
                <Link
                  to="/portfolio"
                  className="px-6 py-3 sm:px-8 sm:py-[14px] bg-transparent border border-[rgba(255,255,255,0.22)] text-white font-sans text-[11px] tracking-[0.15em] uppercase font-semibold rounded-full transition-all duration-300 hover:border-[#E10600] hover:bg-[rgba(225,6,0,0.10)] hover:shadow-[0_0_18px_rgba(225,6,0,0.20)] active:scale-[0.97] text-center w-48 sm:w-auto"
                >
                  Explore Portfolio
                </Link>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* ── Bottom controls ───────────────────────────────────── */}
      <div className="absolute bottom-8 sm:bottom-10 inset-x-0 z-20 px-6 sm:px-12 md:px-16 lg:px-24 flex items-center justify-between gap-4">

        {/* Counter + progress bar */}
        <div className="flex items-center gap-3 shrink-0">
          <span className="text-white font-sans text-xs sm:text-sm font-bold tabular-nums tracking-wider">
            {String(current + 1).padStart(2, '0')}
          </span>
          <div className="w-16 sm:w-32 h-[2px] bg-white/10 rounded-full overflow-hidden">
            <motion.div
              key={`progress-${current}`}
              className="h-full bg-[#E10600] rounded-full origin-left"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: SLIDE_DURATION, ease: 'linear' }}
            />
          </div>
          <span className="text-[#A5A5A5] font-sans text-xs sm:text-sm tabular-nums tracking-wider">
            {String(slides.length).padStart(2, '0')}
          </span>
        </div>

        {/* Dots - Hidden on mobile viewports for clean spacing */}
        <div className="hidden sm:flex items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Slide ${i + 1}`}
              className="p-1 flex items-center"
            >
              <motion.div
                animate={{
                  width: i === current ? 28 : 6,
                  backgroundColor: i === current ? '#E10600' : 'rgba(255,255,255,0.28)',
                }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="h-[3px] rounded-full"
              />
            </button>
          ))}
        </div>

        {/* Prev / Next */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={prev}
            disabled={transitioning}
            aria-label="Previous slide"
            className="w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-[rgba(255,255,255,0.15)] flex items-center justify-center text-white hover:border-[#E10600] hover:bg-[rgba(225,6,0,0.12)] hover:shadow-[0_0_14px_rgba(225,6,0,0.25)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={next}
            disabled={transitioning}
            aria-label="Next slide"
            className="w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-[rgba(255,255,255,0.15)] flex items-center justify-center text-white hover:border-[#E10600] hover:bg-[rgba(225,6,0,0.12)] hover:shadow-[0_0_14px_rgba(225,6,0,0.25)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ── Vertical track (desktop) ──────────────────────────── */}
      <div className="hidden xl:flex absolute right-10 top-1/2 -translate-y-1/2 z-20 flex-col items-center gap-3">
        {slides.map((_, i) => (
          <button key={i} onClick={() => goTo(i)} aria-label={`Slide ${i + 1}`}>
            <motion.div
              animate={{
                height: i === current ? 48 : 14,
                backgroundColor: i === current ? '#E10600' : 'rgba(255,255,255,0.22)',
              }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="w-[2px] rounded-full"
            />
          </button>
        ))}
      </div>

    </section>
  );
}
