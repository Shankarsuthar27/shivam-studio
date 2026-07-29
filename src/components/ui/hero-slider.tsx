import { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/* ─── Slide Data ────────────────────────────────────────────── */
const slides = [
  {
    id: 0,
    image: '/1.jpg',
    label: 'PHOTOGRAPHY AGENCY',
    heading: ['Turning Real', 'Moments Into', 'Timeless Art'],
    description:
      'We blend creativity and precision to craft timeless images that preserve emotions, celebrate love, and tell unforgettable stories through every frame.',
  },
  {
    id: 1,
    image: '/2.jpg',
    label: 'CINEMATIC FILMMAKING',
    heading: ['Every Frame', 'Tells Your', 'Story.'],
    description:
      'From intimate portraits to grand celebrations, our lens captures the soul of every moment with artistic precision and deep emotional resonance.',
  },
  {
    id: 2,
    image: '/3.jpg',
    label: 'LUXURY PORTRAITS',
    heading: ['Crafted Visuals.', 'Honest', 'Emotions.'],
    description:
      'Award-winning visual storytelling rooted in authenticity. We create images that move, inspire, and endure across generations.',
  },
];

const SLIDE_DURATION = 7000;

/* ─── Component ─────────────────────────────────────────────── */
export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [progress, setProgress] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const intervalRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const progressRAF = useRef<number>(0);
  const progressStart = useRef<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  /* Mouse parallax */
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 40, damping: 18 });
  const springY = useSpring(rawY, { stiffness: 40, damping: 18 });
  const imgX = useTransform(springX, [-1, 1], [-20, 20]);
  const imgY = useTransform(springY, [-1, 1], [-12, 12]);

  /* Progress animation */
  const animateProgress = useCallback(() => {
    const tick = (now: number) => {
      if (!progressStart.current) progressStart.current = now;
      const elapsed = now - progressStart.current;
      const pct = Math.min((elapsed / SLIDE_DURATION) * 100, 100);
      setProgress(pct);
      if (pct < 100) progressRAF.current = requestAnimationFrame(tick);
    };
    progressStart.current = 0;
    if (progressRAF.current) cancelAnimationFrame(progressRAF.current);
    progressRAF.current = requestAnimationFrame(tick);
  }, []);

  /* Auto-advance */
  const startTimer = useCallback(() => {
    if (intervalRef.current) clearTimeout(intervalRef.current);
    animateProgress();
    intervalRef.current = setTimeout(() => {
      setDirection(1);
      setCurrent((p) => (p + 1) % slides.length);
    }, SLIDE_DURATION);
  }, [animateProgress]);

  useEffect(() => {
    startTimer();
    return () => {
      if (intervalRef.current) clearTimeout(intervalRef.current);
      if (progressRAF.current) cancelAnimationFrame(progressRAF.current);
    };
  }, [current, startTimer]);

  /* Controls */
  const goTo = (idx: number) => {
    setDirection(idx > current ? 1 : -1);
    setCurrent(idx);
  };
  const prev = () => {
    setDirection(-1);
    setCurrent((p) => (p - 1 + slides.length) % slides.length);
  };
  const next = () => {
    setDirection(1);
    setCurrent((p) => (p + 1) % slides.length);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const r = containerRef.current.getBoundingClientRect();
    rawX.set((e.clientX - r.left - r.width / 2) / (r.width / 2));
    rawY.set((e.clientY - r.top - r.height / 2) / (r.height / 2));
  };

  const slide = slides[current];

  /* Slide variants */
  const imgVariants = {
    enter: (d: number) => ({ opacity: 0, scale: 1.06, x: d * 60 }),
    center: { opacity: 1, scale: 1, x: 0 },
    exit: (d: number) => ({ opacity: 0, scale: 0.98, x: d * -40 }),
  };

  const textLineVariant = {
    hidden: { y: '105%', opacity: 0 },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: { duration: 0.85, delay: i * 0.10, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
    }),
    exit: { y: '-60%', opacity: 0, transition: { duration: 0.4, ease: 'easeIn' as const } },
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full h-screen min-h-[600px] overflow-hidden bg-[#111111] select-none"
      aria-label="Hero slider"
    >
      {/* ── Background images with Ken Burns ──────────────────── */}
      <AnimatePresence initial={false} custom={direction} mode="sync">
        <motion.div
          key={`bg-${current}`}
          custom={direction}
          variants={imgVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 1.1, ease: [0.32, 0, 0.67, 0] }}
          className="absolute inset-0"
          style={{ x: imgX, y: imgY, willChange: 'transform' }}
        >
          <motion.img
            src={slide.image}
            alt=""
            loading="eager"
            className="w-full h-full object-cover"
            initial={{ scale: 1.0 }}
            animate={{ scale: 1.09 }}
            transition={{ duration: SLIDE_DURATION / 1000 + 1.5, ease: 'linear' }}
          />
        </motion.div>
      </AnimatePresence>

      {/* ── Gradient overlay ─────────────────────────────────── */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg,rgba(0,0,0,.88) 0%,rgba(0,0,0,.62) 38%,rgba(0,0,0,.28) 65%,rgba(0,0,0,.10) 100%)',
        }}
      />
      {/* top vignette for navbar */}
      <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-black/55 to-transparent z-10 pointer-events-none" />
      {/* bottom vignette for controls */}
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/60 to-transparent z-10 pointer-events-none" />

      {/* ── Ambient floating glows ────────────────────────────── */}
      <div className="absolute inset-0 z-[11] pointer-events-none overflow-hidden">
        {[
          { w: 420, l: '5%',  t: '20%', op: 0.06, d: 7 },
          { w: 260, l: '18%', t: '60%', op: 0.04, d: 9 },
          { w: 340, l: '35%', t: '35%', op: 0.03, d: 11 },
          { w: 200, l: '55%', t: '70%', op: 0.025, d: 8 },
        ].map((p, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: p.w,
              height: p.w,
              left: p.l,
              top: p.t,
              background: `radial-gradient(circle, rgba(225,6,0,${p.op}) 0%, transparent 70%)`,
              filter: 'blur(60px)',
            }}
            animate={{ y: [-18, 18, -18], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: p.d, repeat: Infinity, ease: 'easeInOut', delay: i * 1.2 }}
          />
        ))}

        {/* Lens flare dot */}
        <motion.div
          className="absolute w-2 h-2 rounded-full bg-white"
          style={{ left: '62%', top: '22%', filter: 'blur(3px)', boxShadow: '0 0 24px 8px rgba(255,255,255,0.12)' }}
          animate={{ opacity: [0, 0.5, 0], scale: [0.8, 1.4, 0.8] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        />
      </div>

      {/* ── Hero content ─────────────────────────────────────── */}
      <div className="relative z-20 h-full flex flex-col justify-center px-7 sm:px-12 md:px-16 lg:px-24 pt-24">
        <div className="max-w-[660px]">

          {/* Label */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`label-${current}`}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 mb-7"
            >
              <div className="h-px w-8 bg-[#E10600]" />
              <span className="text-[10px] tracking-[0.28em] text-[#E10600] uppercase font-sans font-semibold">
                {slide.label}
              </span>
              <div className="h-px w-4 bg-[#E10600]/30" />
            </motion.div>
          </AnimatePresence>

          {/* Heading — line-by-line clip reveal */}
          <div className="mb-7 space-y-1">
            <AnimatePresence mode="wait">
              {slide.heading.map((line, i) => (
                <div key={`${current}-${i}`} className="overflow-hidden">
                  <motion.h1
                    custom={i}
                    variants={textLineVariant}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="text-[52px] sm:text-[68px] md:text-[80px] lg:text-[96px] xl:text-[108px] font-black text-white leading-[0.91] tracking-[-0.035em]"
                    style={{ fontFamily: '"Geist Variable", sans-serif' }}
                  >
                    {line}
                  </motion.h1>
                </div>
              ))}
            </AnimatePresence>
          </div>

          {/* Description */}
          <AnimatePresence mode="wait">
            <motion.p
              key={`desc-${current}`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.7, delay: 0.38 }}
              className="text-[15px] leading-[1.75] text-[rgba(255,255,255,0.72)] font-sans font-light max-w-[500px] mb-10"
            >
              {slide.description}
            </motion.p>
          </AnimatePresence>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="flex flex-wrap gap-4"
          >
            <Link
              to="/booking"
              className="relative overflow-hidden px-8 py-[14px] bg-white text-[#111111] font-sans text-[11px] tracking-[0.15em] uppercase font-bold rounded-full transition-all duration-400 hover:bg-[#E10600] hover:text-white hover:shadow-[0_0_32px_rgba(225,6,0,0.45)] hover:scale-[1.03] active:scale-[0.98]"
            >
              Book Your Session
            </Link>
            <Link
              to="/portfolio"
              className="px-8 py-[14px] bg-transparent border border-[rgba(255,255,255,0.22)] text-white font-sans text-[11px] tracking-[0.15em] uppercase font-semibold rounded-full transition-all duration-400 hover:border-[#E10600] hover:bg-[rgba(225,6,0,0.10)] hover:shadow-[0_0_20px_rgba(225,6,0,0.20)] backdrop-blur-sm active:scale-[0.98]"
            >
              Explore Portfolio
            </Link>
          </motion.div>
        </div>
      </div>

      {/* ── Bottom Controls ───────────────────────────────────── */}
      <div className="absolute bottom-8 sm:bottom-10 inset-x-0 z-20 px-7 sm:px-12 md:px-16 lg:px-24 flex items-center justify-between gap-4">

        {/* Counter + Progress bar */}
        <div className="flex items-center gap-3 shrink-0">
          <span className="text-white font-sans text-sm font-bold tabular-nums tracking-wider">
            {String(current + 1).padStart(2, '0')}
          </span>
          <div className="w-20 sm:w-32 h-[2px] bg-white/15 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#E10600] rounded-full transition-none"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-[#A5A5A5] font-sans text-sm tabular-nums tracking-wider">
            {String(slides.length).padStart(2, '0')}
          </span>
        </div>

        {/* Dot indicators */}
        <div className="flex items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              className="p-1 flex items-center"
            >
              <motion.div
                animate={{
                  width: i === current ? 28 : 6,
                  backgroundColor: i === current ? '#E10600' : 'rgba(255,255,255,0.30)',
                }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="h-[3px] rounded-full"
              />
            </button>
          ))}
        </div>

        {/* Prev / Next */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={prev}
            aria-label="Previous slide"
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[rgba(255,255,255,0.15)] flex items-center justify-center text-white hover:border-[#E10600] hover:bg-[rgba(225,6,0,0.12)] hover:shadow-[0_0_14px_rgba(225,6,0,0.25)] transition-all duration-300 backdrop-blur-sm"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={next}
            aria-label="Next slide"
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[rgba(255,255,255,0.15)] flex items-center justify-center text-white hover:border-[#E10600] hover:bg-[rgba(225,6,0,0.12)] hover:shadow-[0_0_14px_rgba(225,6,0,0.25)] transition-all duration-300 backdrop-blur-sm"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ── Vertical track (right side desktop) ──────────────── */}
      <div className="hidden xl:flex absolute right-10 top-1/2 -translate-y-1/2 z-20 flex-col items-center gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Slide ${i + 1}`}
          >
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
