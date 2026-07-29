import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Camera } from "lucide-react";
import { useRef, useEffect } from "react";

interface PolaroidItem {
  id: number;
  src: string;
  top: string;
  left: string;
  width: string;
  rotation: number;
  speed: string;
  depth: number;
}

const polaroids: PolaroidItem[] = [
  {
    id: 1,
    src: "/img1.jpg",
    top: "10%",
    left: "5%",
    width: "120px",
    rotation: -6,
    speed: "animate-float-slow",
    depth: 0.15,
  },
  {
    id: 2,
    src: "/img2.jpg",
    top: "18%",
    left: "22%",
    width: "90px",
    rotation: 5,
    speed: "animate-float-medium",
    depth: 0.25,
  },
  {
    id: 3,
    src: "/img3.jpg",
    top: "5%",
    left: "76%",
    width: "130px",
    rotation: -4,
    speed: "animate-float-slow",
    depth: 0.2,
  },
  {
    id: 4,
    src: "/img4.jpg",
    top: "22%",
    left: "88%",
    width: "110px",
    rotation: 8,
    speed: "animate-float-fast",
    depth: 0.3,
  },
  {
    id: 5,
    src: "/img5.jpg",
    top: "70%",
    left: "3%",
    width: "100px",
    rotation: 7,
    speed: "animate-float-medium",
    depth: 0.2,
  },
  {
    id: 6,
    src: "/img6.jpg",
    top: "78%",
    left: "18%",
    width: "120px",
    rotation: -5,
    speed: "animate-float-slow",
    depth: 0.15,
  },
  {
    id: 7,
    src: "/img7.jpg",
    top: "65%",
    left: "80%",
    width: "140px",
    rotation: -6,
    speed: "animate-float-slow",
    depth: 0.22,
  },
  {
    id: 8,
    src: "/img8.jpg",
    top: "75%",
    left: "65%",
    width: "90px",
    rotation: 4,
    speed: "animate-float-fast",
    depth: 0.35,
  },
  {
    id: 9,
    src: "/img9.jpg",
    top: "40%",
    left: "92%",
    width: "115px",
    rotation: -7,
    speed: "animate-float-slow",
    depth: 0.18,
  },
  {
    id: 10,
    src: "/img10.jpg",
    top: "45%",
    left: "2%",
    width: "105px",
    rotation: 5,
    speed: "animate-float-medium",
    depth: 0.28,
  },
];

export const Demo = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Mouse position hooks for parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 100, damping: 20 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
      const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
      mouseX.set(x);
      mouseY.set(y);
    };

    const handleMouseLeave = () => {
      mouseX.set(0);
      mouseY.set(0);
    };

    window.addEventListener("mousemove", handleMouseMove);
    containerRef.current?.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      containerRef.current?.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-[92vh] bg-background flex flex-col items-center justify-center overflow-hidden pt-28 pb-12 select-none"
    >
      
      {/* Background Linen Wall hint (very subtle grid) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none"></div>

      {/* Floating Polaroid Collage */}
      <div className="hidden md:block absolute inset-0 z-0 pointer-events-none">
        {polaroids.map((card) => {
          // Map mouse coordinates to displacement relative to depth
          const x = useTransform(smoothMouseX, (val) => val * card.depth * 80);
          const y = useTransform(smoothMouseY, (val) => val * card.depth * 80);

          return (
            <motion.div
              key={card.id}
              style={{
                top: card.top,
                left: card.left,
                width: card.width,
                x,
                y,
                "--rot": `${card.rotation}deg`,
              } as any}
              className={`absolute aspect-[4/5] bg-[#161616] border border-border p-2 rounded-lg flex flex-col justify-between group pointer-events-auto cursor-pointer ${card.speed}`}
            >
              <div className="w-full aspect-square rounded-[10px] overflow-hidden bg-[#0d0d0d] relative">
                <motion.img
                  src={card.src}
                  alt={`Clipping-${card.id}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="h-6 flex items-center justify-center">
                <span className="text-[7px] tracking-widest text-[#A8A8A8] uppercase font-sans font-semibold">
                  SHIVAM • GALLERY
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Centered Editorial Content */}
      <div className="relative z-10 text-center max-w-3xl px-6 pointer-events-auto">
        
        {/* Eyebrow Label */}
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-[10px] tracking-[0.2em] font-sans font-semibold text-[#E10600] uppercase flex items-center justify-center gap-1.5 mb-6"
        >
          <Camera className="w-3.5 h-3.5 text-[#E10600] stroke-[1.5]" />
          Award Winning Photography Studio
        </motion.span>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl sm:text-7xl font-serif text-white tracking-[-0.05em] leading-[0.9] font-light mb-8 select-text"
        >
          Capturing Stories <br />
          <span className="italic text-[#A8A8A8]">That Last Forever</span>
        </motion.h1>

        {/* Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-base text-[#A8A8A8] font-serif leading-relaxed max-w-xl mx-auto mb-10 select-text font-light"
        >
          Professional wedding, portrait, fashion, maternity, newborn and commercial photography crafted with restraint, quiet composition, and editorial elegance.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            to="/booking"
            className="px-6 py-3.5 bg-[#E10600] hover:bg-[#FF2B2B] text-white font-sans text-[10px] tracking-widest uppercase font-bold rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(225,6,0,0.35)]"
          >
            Book Your Shoot
          </Link>
          <Link
            to="/portfolio"
            className="px-6 py-3.5 bg-transparent border border-[rgba(255,255,255,0.15)] hover:border-[#E10600] text-white font-sans text-[10px] tracking-widest uppercase font-semibold rounded-full transition-colors duration-300"
          >
            View Portfolio
          </Link>
        </motion.div>

      </div>

      {/* Horizontal Polaroid Swipe list for Mobile */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="md:hidden flex gap-5 overflow-x-auto w-full max-w-full px-6 py-6 mt-12 no-scrollbar scroll-smooth snap-x snap-mandatory z-10"
      >
        {polaroids.map((card) => (
          <div
            key={card.id}
            style={{ width: "190px", transform: `rotate(${card.rotation * 0.5}deg)` }}
            className="flex-shrink-0 bg-[#161616] border border-border p-3 rounded-2xl flex flex-col justify-between aspect-[4/5] snap-center shadow-md"
          >
            <div className="w-full aspect-square rounded-xl overflow-hidden bg-[#0d0d0d]">
              <img
                src={card.src}
                alt={`Clipping-${card.id}`}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="h-6 flex items-center justify-center">
              <span className="text-[8px] tracking-widest text-[#A8A8A8] uppercase font-sans font-semibold">
                SHIVAM • GALLERY
              </span>
            </div>
          </div>
        ))}
      </motion.div>

    </section>
  );
};
export default Demo;
