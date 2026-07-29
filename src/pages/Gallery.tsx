import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Maximize2, Loader } from "lucide-react";
import { portfolioItems } from "../data/mockData";

export const Gallery = () => {
  const [items, setItems] = useState(portfolioItems);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const observerRef = useRef<HTMLDivElement | null>(null);

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, items]);

  const handlePrev = () => {
    setLightboxIndex(prev => {
      if (prev === null) return null;
      return prev === 0 ? items.length - 1 : prev - 1;
    });
  };

  const handleNext = () => {
    setLightboxIndex(prev => {
      if (prev === null) return null;
      return prev === items.length - 1 ? 0 : prev + 1;
    });
  };

  // Simulate infinite scroll using Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && !loadingMore && hasMore) {
          loadMorePhotos();
        }
      },
      { threshold: 1.0 }
    );

    if (observerRef.current) {
      observer.observe(observerRef.current);
    }

    return () => observer.disconnect();
  }, [loadingMore, hasMore]);

  const loadMorePhotos = () => {
    setLoadingMore(true);
    setTimeout(() => {
      // Append duplicates with new unique IDs to simulate infinite pictures
      const nextBatch = portfolioItems.map(item => ({
        ...item,
        id: `${item.id}-dup-${Date.now()}-${Math.random()}`
      }));
      
      setItems(prev => [...prev, ...nextBatch]);
      setLoadingMore(false);
      
      // Stop infinite loading after 3 rounds
      if (items.length > 40) {
        setHasMore(false);
      }
    }, 1500);
  };

  return (
    <div className="bg-background text-foreground min-h-screen pt-32 pb-24 px-6 md:px-8 select-none">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] tracking-[0.2em] font-sans font-semibold text-muted-foreground uppercase">Immersive Experience</span>
          <h1 className="text-4xl md:text-6xl font-serif mt-3 text-foreground tracking-tight">Infinite Gallery</h1>
          <p className="text-sm text-muted-foreground mt-4 leading-relaxed font-serif font-light">
            Scroll down to continuously load cinematic layouts, candid lighting portraits, and editorial wedding captures.
          </p>
        </div>

        {/* Masonry Layout */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
              className="break-inside-avoid relative rounded-2xl overflow-hidden cursor-pointer border border-border bg-card flex flex-col group"
              onClick={() => setLightboxIndex(index)}
            >
              <div className="overflow-hidden relative w-full h-full">
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="w-full object-cover rounded-t-2xl transition-transform duration-700 group-hover:scale-102 filter grayscale-[15%] group-hover:grayscale-0"
                />
                <div className="absolute top-4 right-4 w-8 h-8 bg-[#0b0b0b]/80 rounded-full flex items-center justify-center border border-border opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Maximize2 className="w-3.5 h-3.5 text-primary" />
                </div>
              </div>
              <div className="p-5 border-t border-border bg-card flex flex-col gap-1 rounded-b-2xl">
                <span className="text-[9px] tracking-widest text-muted-foreground uppercase font-semibold font-sans">{item.category}</span>
                <h3 className="text-sm font-serif font-normal text-foreground leading-none">{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Infinite scroll trigger anchor */}
        <div ref={observerRef} className="w-full flex items-center justify-center mt-12 py-6">
          {loadingMore && (
            <div className="flex items-center gap-2 text-[10px] font-sans font-semibold tracking-widest uppercase text-foreground">
              <Loader className="w-4 h-4 animate-spin stroke-[1.5]" />
              <span>Loading More Content...</span>
            </div>
          )}
          {!hasMore && (
            <span className="text-[10px] font-sans font-semibold tracking-widest uppercase text-muted-foreground/60">
              End of Gallery
            </span>
          )}
        </div>

        {/* Lightbox Component */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-[#0b0b0b]/95 flex items-center justify-center p-4 backdrop-blur-sm"
            >
              {/* Close Icon */}
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute top-6 right-6 text-white/70 hover:text-white hover:scale-110 transition-all p-2 z-50"
                aria-label="Close Lightbox"
              >
                <X className="w-6 h-6 stroke-[1.5]" />
              </button>

              {/* Prev Icon */}
              <button
                onClick={handlePrev}
                className="absolute left-6 text-white/70 hover:text-white hover:scale-110 transition-all p-2.5 bg-neutral-900/40 rounded-full backdrop-blur z-50"
                aria-label="Previous Image"
              >
                <ChevronLeft className="w-6 h-6 stroke-[1.5]" />
              </button>

              {/* Next Icon */}
              <button
                onClick={handleNext}
                className="absolute right-6 text-white/70 hover:text-white hover:scale-110 transition-all p-2.5 bg-neutral-900/40 rounded-full backdrop-blur z-50"
                aria-label="Next Image"
              >
                <ChevronRight className="w-6 h-6 stroke-[1.5]" />
              </button>

              {/* Gallery Image Display */}
              <div className="relative max-w-5xl max-h-[85vh] flex flex-col items-center select-none">
                <motion.img
                  key={items[lightboxIndex].id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4 }}
                  src={items[lightboxIndex].src}
                  alt={items[lightboxIndex].title}
                  className="max-w-full max-h-[72vh] object-contain rounded-xl border border-neutral-900"
                />
                
                {/* Details Footer - Flat White Card */}
                <div className="mt-6 bg-card border border-border rounded-xl p-4 text-center max-w-sm w-full">
                  <span className="text-[9px] tracking-widest text-muted-foreground uppercase font-semibold font-sans">
                    {items[lightboxIndex].category}
                  </span>
                  <h2 className="text-base font-serif font-normal text-foreground mt-1">
                    {items[lightboxIndex].title}
                  </h2>
                  <span className="text-[10px] text-muted-foreground/80 font-sans font-light mt-1.5 block">
                    {lightboxIndex + 1} / {items.length}
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};
export default Gallery;
