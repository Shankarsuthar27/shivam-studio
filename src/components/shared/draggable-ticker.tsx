import { useRef, useEffect } from 'react';
import { 
  motion, 
  useMotionValue, 
  useSpring, 
  useScroll, 
  useVelocity, 
  useTransform 
} from 'framer-motion';

const tickerItems = [
  { type: 'text', content: 'FINE ART' },
  { type: 'image', src: '/img1.jpg' },
  { type: 'text', content: 'WEDDINGS' },
  { type: 'image', src: '/img2.jpg' },
  { type: 'text', content: 'EDITORIAL' },
  { type: 'image', src: '/img3.jpg' },
  { type: 'text', content: 'CINEMATIC' },
  { type: 'image', src: '/img5.jpg' },
  { type: 'text', content: 'STORYTELLING' },
  { type: 'image', src: '/img7.jpg' },
  { type: 'text', content: 'PORTRAITS' },
  { type: 'image', src: '/img8.jpg' },
  { type: 'text', content: 'ADVERTISING' },
  { type: 'image', src: '/img10.jpg' },
  { type: 'text', content: 'MEMORIES' },
  { type: 'image', src: '/img11.jpg' },
];

export default function DraggableTicker() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const isHovered = useRef(false);

  // Position control using framer-motion springs
  const x = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 80, damping: 20 });

  // ── Scroll Skew Interaction ──
  // Grab page scroll position & velocity to create a dynamic physical tilt
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const skew = useTransform(scrollVelocity, [-2000, 2000], [-8, 8]);
  const springSkew = useSpring(skew, { stiffness: 100, damping: 30 });

  // Triple the items to make the infinite loop scroll seamlessly
  const items = [...tickerItems, ...tickerItems, ...tickerItems];

  useEffect(() => {
    let animationFrameId: number;
    const speed = -0.65; // Auto scroll speed pixels per frame

    const handleMouseEnter = () => { isHovered.current = true; };
    const handleMouseLeave = () => { isHovered.current = false; };

    const updatePosition = () => {
      if (!isDragging.current) {
        let currentX = x.get();
        
        // Loop boundary: if scrolled half-way, reset positions
        const sliderWidth = sliderRef.current?.offsetWidth || 0;
        const limit = -(sliderWidth / 3);

        if (currentX <= limit) {
          currentX = 0;
        } else if (currentX > 0) {
          currentX = limit;
        }

        // Apply automatic scroll only when not hovered
        if (!isHovered.current) {
          x.set(currentX + speed);
        } else {
          x.set(currentX + speed * 0.15); // Slow down on hover
        }
      }
      animationFrameId = requestAnimationFrame(updatePosition);
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mouseenter', handleMouseEnter);
      container.addEventListener('mouseleave', handleMouseLeave);
    }

    animationFrameId = requestAnimationFrame(updatePosition);

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (container) {
        container.removeEventListener('mouseenter', handleMouseEnter);
        container.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, [x]);

  return (
    <motion.section 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="py-16 bg-background border-t border-b border-white/5 overflow-hidden select-none"
    >
   

      {/* Main Draggable Ticker Container */}
      <div 
        ref={containerRef}
        className="w-full cursor-grab active:cursor-grabbing overflow-hidden py-4 relative z-10"
      >
        <motion.div
          ref={sliderRef}
          style={{ x: springX, skewX: springSkew }}
          drag="x"
          onDragStart={() => { isDragging.current = true; }}
          onDragEnd={() => { isDragging.current = false; }}
          dragConstraints={{ left: -3000, right: 0 }}
          dragElastic={0.15}
          className="flex items-center gap-8 w-max px-4"
        >
          {items.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-8 shrink-0 select-none pointer-events-none"
            >
              {item.type === 'text' ? (
                <span 
                  className="text-4xl md:text-5xl font-sans font-black tracking-tighter text-white/10 hover:text-white/30 transition-colors duration-300 select-none"
                  style={{ fontFamily: '"Geist Variable", sans-serif' }}
                >
                  {item.content}
                </span>
              ) : (
                <div className="w-36 h-24 md:w-48 md:h-32 rounded-2xl overflow-hidden border border-white/10 shadow-[0_8px_24px_rgba(0,0,0,0.4)]">
                  <img
                    src={item.src}
                    alt="Gallery item"
                    className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-500"
                  />
                </div>
              )}
              {/* Gold/Red dot separator */}
              <div className="w-1.5 h-1.5 rounded-full bg-[#E10600]/40 shrink-0" />
            </div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
