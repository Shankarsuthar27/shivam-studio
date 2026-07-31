import HeroSlider from "../components/ui/hero-slider";
import { AnimatedCounter } from "../components/shared/AnimatedCounter";
import StickyScroll from "../components/ui/sticky-scroll";
import DraggableTicker from "../components/shared/draggable-ticker";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Camera,
  ChevronRight,
  Play
} from "lucide-react";
import {
  portfolioItems,
  testimonialsData,
  faqData
} from "../data/mockData";
import { useState } from "react";
import Marquee from "@/components/ui/Marquee";

export const Home = () => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);



  const categories = [
    { name: "Weddings", count: "120+ Shoots", img: "/img1.jpg" },
    { name: "Portraits", count: "340+ Sessions", img: "/img2.jpg" },
    { name: "Fashion", count: "80+ Lookbooks", img: "/img3.jpg" },
    { name: "Kids", count: "90+ Sessions", img: "/img4.jpg" },
    { name: "Maternity", count: "110+ Shoots", img: "/img5.jpg" },
    { name: "Commercial", count: "150+ Projects", img: "/img6.jpg" }
  ];

  const awards = [
    { title: "Best Wedding Photographer", year: "2025", organization: "WPA International" },
    { title: "Editorial Excellence Gold", year: "2024", organization: "Vogue Creative Awards" },
    { title: "Top 50 Creative Studios", year: "2023", organization: "Lens Culture Magazine" },
    { title: "Outstanding Commercial Artist", year: "2025", organization: "AdWeek Awards" }
  ];

  return (
    <div className="bg-background text-foreground select-none">
      
      {/* Hero Section */}
      <HeroSlider />

      {/* Categories Grid - Restyled to flat white surfaces with border */}
      <section className="py-24 px-6 md:px-8 max-w-7xl mx-auto border-t border-border">
        <div className="mb-16">
           <motion.span
               initial={{ y: '100%' }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.90, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                 <span className="text-[10px] tracking-[0.2em] font-sans font-semibold text-muted-foreground uppercase">Categories</span>
              </motion.span>
          

   <motion.span
               initial={{ y: '100%' }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.90, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                 <h2 className="text-5xl md:text-6xl font-serif mt-0.5 md:mt-3 text-foreground">Featured Fields</h2>
              </motion.span>

         
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.08, ease: "easeInOut" }}
              className="group relative h-96 rounded-2xl overflow-hidden border border-border bg-card cursor-pointer"
            >
              <img
                src={cat.img}
                alt={cat.name}
                className="w-full h-full object-cover transition-transform duration-[800ms] group-hover:scale-105 filter grayscale-[20%] group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-6">
                <span className="text-[9px] text-[#ffffff]/70 tracking-widest uppercase font-semibold font-sans">{cat.count}</span>
                <h3 className="text-xl font-serif text-white mt-1">{cat.name}</h3>
                <div className="h-[1px] w-8 bg-[#ffffff] mt-3 group-hover:w-16 transition-all duration-500"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Sticky Scroll Gallery — replaces Why Choose Us */}
      <StickyScroll />

      {/* Statistics Section - Flat layout */}
      <section className="py-20 px-6 md:px-8 max-w-7xl mx-auto text-center border-t border-border">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex flex-col items-center">
            <AnimatedCounter value={2500} suffix="+" />
            <span className="text-[10px] text-muted-foreground tracking-widest uppercase font-semibold font-sans mt-3">Happy Clients</span>
          </div>
          <div className="flex flex-col items-center">
            <AnimatedCounter value={150} suffix="+" />
            <span className="text-[10px] text-muted-foreground tracking-widest uppercase font-semibold font-sans mt-3">Awards Won</span>
          </div>
          <div className="flex flex-col items-center">
            <AnimatedCounter value={12} suffix="+" />
            <span className="text-[10px] text-muted-foreground tracking-widest uppercase font-semibold font-sans mt-3">Years Experience</span>
          </div>
          <div className="flex flex-col items-center">
            <AnimatedCounter value={50} suffix="K+" />
            <span className="text-[10px] text-muted-foreground tracking-widest uppercase font-semibold font-sans mt-3">Photos Delivered</span>
          </div>
        </div>
      </section>

      {/* Featured Portfolio Preview - Katherine Pihl Style Wall */}
      <section className="py-24 bg-[#ffffff] text-black border-t border-[#b3b3b3]/20">
        <div className="max-w-7xl lg:max-w-[1400px] xl:max-w-[1600px] mx-auto px-6 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <span className="text-[10px] tracking-[0.07em] font-sans font-light text-[#999999] uppercase">Selected Works</span>
              <h2 className="text-4xl md:text-5xl font-serif mt-3 text-black tracking-[-0.02em] font-light">Visual Stories</h2>
            </div>
            <Link
              to="/portfolio"
              className="flex items-center gap-1.5 text-xs text-black hover:opacity-75 transition-opacity mt-4 md:mt-0 font-sans tracking-[0.07em] uppercase font-light border-b border-black pb-0.5"
            >
              Explore Full Portfolio <ChevronRight className="w-3 h-3 text-black" />
            </Link>
          </div>
          
          {/* Flat 3-column layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
            {portfolioItems.slice(0, 6).map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className="flex flex-col gap-3 group cursor-pointer"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-none border-0 shadow-none bg-neutral-100 shrink-0">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover rounded-none transition-opacity duration-300 group-hover:opacity-90 filter grayscale-[10%]"
                  />
                  {/* Display Title Overlay - Ryhmes/Playfair Style */}
                  <div className="absolute bottom-4 left-4 z-10 pointer-events-none">
                    <span 
                      className="text-2xl md:text-3xl font-serif font-light text-white tracking-[-0.03em] drop-shadow-sm uppercase"
                      style={{ fontWeight: 300 }}
                    >
                      {item.title}
                    </span>
                  </div>
                  {/* Date stamp - Publication byline */}
                  <div className="absolute top-4 right-4 z-10 pointer-events-none">
                    <span className="text-[10px] tracking-[0.07em] font-sans font-normal text-white uppercase bg-black/35 px-2.5 py-1 backdrop-blur-sm">
                      MOMENT • 2026
                    </span>
                  </div>
                </div>
                {/* Project Label - Left Aligned Stack */}
                <div className="flex flex-col gap-1 pr-4">
                  <span className="text-[13px] font-sans font-medium text-black">
                    {item.title}
                  </span>
                  <span className="text-[13px] font-sans font-normal text-[#999999]">
                    {item.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
<Marquee/>
      {/* Draggable Ticker */}
      <DraggableTicker />

      {/* Testimonials - Restyled, monochrome */}



      <section className="py-24 max-w-7xl mx-auto px-6 md:px-8 border-t border-border">
        <div className="text-center max-w-2xl mx-auto mb-16">
                <div className="text-5xl font-serif text-foreground mt-4 tracking-tight leading-none flex flex-col items-center gap-1">
            <div className="overflow-hidden py-1">
          
            <motion.span
                initial={{ x: '100%' }}
                whileInView={{ x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.90, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                 <h2 className="text-5xl md:text-6xl font-serif mt-0.5 md:mt-3 text-foreground">What Clients Say</h2>
              </motion.span>

            </div>
            <div className="overflow-hidden py-1">
              <motion.span
                initial={{ x: '100%' }}
                whileInView={{ x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.90, delay: 0.09, ease: [0.16, 1, 0.3, 1] }}
                className="block italic text-muted-foreground"
              >
                
Reviews
              </motion.span>
            </div>
          </div>



          
         
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonialsData.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="p-8 bg-card rounded-2xl border border-border flex flex-col justify-between"
            >
              <div>
                <p className="text-sm text-muted-foreground font-serif font-light leading-relaxed italic mb-8">
                  "{item.review}"
                </p>
              </div>
              <div className="flex items-center gap-4 border-t border-border pt-5 font-sans">
                <img
                  src={item.photo}
                  alt={item.name}
                  className="w-10 h-10 rounded-full object-cover border border-border"
                />
                <div>
                  <h4 className="text-xs font-bold text-foreground">{item.name}</h4>
                  <span className="text-[9px] text-muted-foreground/80 tracking-widest uppercase font-semibold">{item.eventType}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Awards Section - Flat details */}
      <section className="py-24 bg-card border-t border-border">
        <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          <div>
            <span className="text-[10px] tracking-[0.2em] font-sans font-semibold text-muted-foreground uppercase">Awards</span>
            <h2 className="text-4xl font-serif mt-3 text-foreground leading-none">Studio Mentions</h2>
            <p className="text-xs text-muted-foreground mt-4 leading-relaxed font-serif font-light">
              Our dedication to capturing raw beauty has earned us several accolades from international wedding boards and fashion publications.
            </p>
          </div>
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {awards.map((award, index) => (
              <div
                key={index}
                className="p-6 bg-background rounded-2xl border border-border flex items-start gap-4"
              >
                <div className="w-9 h-9 bg-card rounded-full flex items-center justify-center shrink-0 border border-border">
                  <Camera className="w-4 h-4 text-primary stroke-[1.5]" />
                </div>
                <div>
                  <span className="text-[9px] text-muted-foreground/80 tracking-widest uppercase font-sans font-semibold">
                    {award.organization} • {award.year}
                  </span>
                  <h4 className="text-sm font-serif font-normal text-foreground mt-1">{award.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Behind The Scenes / Cinematic container */}
      <section className="py-24 max-w-7xl mx-auto px-6 md:px-8 border-t border-border">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Large Cinematic Container with 16px radius, edge-to-edge photography */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative rounded-2xl overflow-hidden border border-border aspect-video lg:aspect-auto lg:h-[420px] bg-background"
          >
            <img
              src="/img7.jpg"
              alt="Behind the scenes studio"
              className="w-full h-full object-cover filter grayscale-[10%]"
            />
            <div className="absolute inset-0 bg-black/40 flex flex-col justify-between p-6">
              <div>
                <span className="text-[9px] tracking-widest text-white/90 uppercase font-sans font-semibold">Cinematic Preview</span>
              </div>
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-serif text-white font-light tracking-wide leading-none">Studio Spaces</h3>
                <button
                  className="w-12 h-12 bg-white hover:bg-[#f7f5f3] rounded-full flex items-center justify-center text-black border border-border transition-colors duration-300"
                  aria-label="Play BTS Video"
                >
                  <Play className="w-4 h-4 fill-black ml-0.5" />
                </button>
              </div>
            </div>
          </motion.div>

          <div>
         
            <div className="overflow-hidden mt-3 py-1">
              <motion.h2
                 initial={{ x: '100%' }}
                whileInView={{ x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.50,  ease: [0.16, 1, 0.3, 1] }}
                className="text-4xl font-serif text-foreground leading-none"
              >
                
              </motion.h2>


<motion.span
                initial={{ x: '100%' }}
                whileInView={{ x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.90, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                <h4 className="text-4xl md:text-4xl font-serif mt-0.5 md:mt-3 text-foreground">Exhibition Tour</h4>

                 <h2 className="text-5xl md:text-6xl font-serif mt-0.5 md:mt-3 text-foreground">The Production Room</h2>
                 <p></p>
              </motion.span>


            </div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
              className="text-sm text-muted-foreground mt-4 leading-relaxed font-serif font-light"
            >
              We believe great photos are born out of chemistry and comfort. Witness our photographers, light directors, and stylists working in harmony inside our warm Manhattan studio.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.25, ease: 'easeOut' }}
              className="flex flex-col gap-4 mt-8 font-serif"
            >
              <div className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2"></span>
                <p className="text-sm text-muted-foreground"><strong className="text-foreground font-normal">Comfort First:</strong> We set up relaxed pre-shoot guides to help ease camera jitters.</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2"></span>
                <p className="text-sm text-muted-foreground"><strong className="text-foreground font-normal">Custom Lighting:</strong> We design lighting moods specifically adjusted to each skin tone.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ - Paper like accordion */}
      <section className="py-24 bg-card border-t border-border">
        <div className="max-w-3xl mx-auto px-6 md:px-8">
          <div className="text-center mb-16">
            <span className="text-[10px] tracking-[0.2em] font-sans font-semibold text-muted-foreground uppercase">Index</span>
            <h2 className="text-4xl font-serif mt-3 text-foreground">Frequently Asked</h2>
          </div>
          <div className="flex flex-col gap-4">
            {faqData.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div
                  key={index}
                  className="bg-background rounded-2xl border border-border overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                    className="w-full p-6 text-left flex items-center justify-between font-serif text-foreground hover:text-primary transition-colors"
                  >
                    <span className="text-base font-normal">{faq.question}</span>
                    <span className="text-primary font-sans text-xs tracking-wider uppercase font-semibold">
                      {isOpen ? "[ Close ]" : "[ Open ]"}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-xs text-muted-foreground font-serif font-light leading-relaxed border-t border-border pt-4">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section - Monochromatic */}
      <section className="py-28 relative overflow-hidden bg-background border-t border-border">
        <div className="max-w-3xl mx-auto text-center px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-[10px] tracking-[0.2em] font-sans font-semibold text-muted-foreground uppercase">Calendar Slots</span>
          </motion.div>
          <div className="text-5xl font-serif text-foreground mt-4 tracking-tight leading-none flex flex-col items-center gap-1">
            <div className="overflow-hidden py-1">
          
            <motion.span
                initial={{ x: '100%' }}
                whileInView={{ x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.90, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                 <h2 className="text-5xl md:text-6xl font-serif mt-0.5 md:mt-3 text-foreground">Ready to Capture</h2>
              </motion.span>

            </div>
            <div className="overflow-hidden py-1">
              <motion.span
                initial={{ x: '100%' }}
                whileInView={{ x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.90, delay: 0.09, ease: [0.16, 1, 0.3, 1] }}
                className="block italic text-muted-foreground"
              >
                Your Memories?
              </motion.span>
            </div>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.22, ease: 'easeOut' }}
            className="text-sm text-muted-foreground mt-6 max-w-lg mx-auto leading-relaxed font-serif font-light"
          >
            Secure your desired shoot date today. Book a free consultation with our team or schedule your shoot directly online.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.32, ease: 'easeOut' }}
            className="flex flex-wrap gap-4 justify-center mt-10"
          >
            <Link
              to="/booking"
              className="px-6 py-3.5 bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground font-sans text-[10px] tracking-widest uppercase font-semibold rounded-full transition-colors duration-300"
            >
              Book Your Shoot
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3.5 bg-card border border-border hover:border-primary text-foreground font-sans text-[10px] tracking-widest uppercase font-semibold rounded-full transition-colors duration-300"
            >
              Contact Studio
            </Link>
          </motion.div>
        </div>
      </section>

    </div>
  );
};
export default Home;
