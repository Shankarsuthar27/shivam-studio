import { motion } from "framer-motion";
import { ShieldCheck, Heart } from "lucide-react";

export const About = () => {
  const team = [
    {
      name: "Aria Thorne",
      role: "Founder & Lead Photographer",
      img: "/img1.jpg",
      desc: "Over 12 years capturing luxury weddings and high-fashion spreads worldwide."
    },
    {
      name: "Julian Cross",
      role: "Creative & Light Director",
      img: "/img2.jpg",
      desc: "Crafts the unique, dramatic contrasts and neon moodscapes of Shivam Studio."
    },
    {
      name: "Mia Lin",
      role: "Lead Fashion Stylist",
      img: "/img3.jpg",
      desc: "Curates custom looks, garments, and makeup moods before each shoot."
    }
  ];

  const milestones = [
    { year: "2014", title: "Studio Founded", desc: "Shivam Studio started in a small loft in Brooklyn, focusing on local creative portraits." },
    { year: "2018", title: "Going Global", desc: "Began traveling worldwide for premium destination weddings and luxury corporate candids." },
    { year: "2022", title: "Manhattan Flagship", desc: "Moved into our current 4,000 sq ft state-of-the-art studio on Fifth Avenue, NY." },
    { year: "2026", title: "Expanding the Vision", desc: "Launching high-contrast drone aerial operations and cinema-grade short-form reels." }
  ];

  return (
    <div className="bg-background text-foreground min-h-screen pt-32 pb-24 px-6 md:px-8 select-none">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-[10px] tracking-[0.2em] font-sans font-semibold text-muted-foreground uppercase">Behind Shivam Studio</span>
          <h1 className="text-4xl md:text-6xl font-serif mt-3 text-foreground tracking-tight">Our Story</h1>
          <p className="text-sm text-muted-foreground mt-4 leading-relaxed font-serif font-light">
            We are a collective of passionate artists, designers, and visual editors dedicated to documenting raw elegance.
          </p>
        </div>

        {/* Studio Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative rounded-2xl overflow-hidden border border-border aspect-video lg:aspect-square bg-card"
          >
            <img
              src="/img4.jpg"
              alt="Shivam Studio Interior"
              className="w-full h-full object-cover filter grayscale-[15%]"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-6"
          >
            <span className="text-[10px] tracking-[0.2em] font-sans font-semibold text-muted-foreground uppercase">Our Philosophy</span>
            <h2 className="text-3xl font-serif text-foreground leading-none">Simplicity Is Sophistication</h2>
            <p className="text-sm text-muted-foreground font-serif font-light leading-relaxed">
              Founded on the belief that photography should do more than just document coordinates and poses — it should preserve chemistry. We strip away standard templates to focus entirely on shadows, contrasts, and glowing highlights.
            </p>
            <p className="text-sm text-muted-foreground font-serif font-light leading-relaxed">
              Every package is processed in-house. Our editors tune variables like grain structures, vignette weights, and custom palettes to ensure every shot feels like a still from a luxury cinema reel.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mt-4">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-primary stroke-[1.5]" />
                <span className="text-sm font-sans font-semibold tracking-wider text-foreground uppercase text-[10px]">Premium Guarantee</span>
              </div>
              <div className="flex items-center gap-3">
                <Heart className="w-5 h-5 text-primary stroke-[1.5]" />
                <span className="text-sm font-sans font-semibold tracking-wider text-foreground uppercase text-[10px]">Comfort Focus</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Studio Tour Section */}
        <section className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[10px] tracking-[0.2em] font-sans font-semibold text-muted-foreground uppercase">Studio Tour</span>
            <h2 className="text-3xl font-serif text-foreground mt-2 leading-none">Our Creative Space</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="h-64 rounded-2xl overflow-hidden border border-border relative group">
              <img
                src="/img5.jpg"
                alt="Main shoot room"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102 filter grayscale-[10%]"
              />
              <div className="absolute inset-0 bg-black/50 flex items-end p-5">
                <span className="text-xs font-sans font-semibold text-white tracking-widest uppercase text-[9px]">01. Central Lighting Stage</span>
              </div>
            </div>
            <div className="h-64 rounded-2xl overflow-hidden border border-border relative group">
              <img
                src="/img6.jpg"
                alt="Editing booth"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102 filter grayscale-[10%]"
              />
              <div className="absolute inset-0 bg-black/50 flex items-end p-5">
                <span className="text-xs font-sans font-semibold text-white tracking-widest uppercase text-[9px]">02. Digital Grading Lounge</span>
              </div>
            </div>
            <div className="h-64 rounded-2xl overflow-hidden border border-border relative group">
              <img
                src="/img7.jpg"
                alt="Wardrobe parlor"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102 filter grayscale-[10%]"
              />
              <div className="absolute inset-0 bg-black/50 flex items-end p-5">
                <span className="text-xs font-sans font-semibold text-white tracking-widest uppercase text-[9px]">03. Wardrobe Parlor</span>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Timeline - Restyled minimal vertical list */}
        <section className="mb-24 bg-card border border-border rounded-2xl p-8 md:p-12">
          <div className="text-center mb-16">
            <span className="text-[10px] tracking-[0.2em] font-sans font-semibold text-muted-foreground uppercase">Milestones</span>
            <h2 className="text-3xl font-serif text-foreground mt-2 leading-none">Experience Timeline</h2>
          </div>
          <div className="relative border-l border-border ml-4 md:ml-32 flex flex-col gap-12">
            {milestones.map((ms, index) => (
              <motion.div
                key={ms.year}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="relative pl-8 md:pl-12"
              >
                {/* Year Badge */}
                <div className="absolute -left-[54px] top-0 bg-primary text-primary-foreground font-sans font-bold text-[9px] tracking-widest uppercase px-2.5 py-1 rounded-full shadow-sm">
                  {ms.year}
                </div>
                
                {/* Timeline Dot */}
                <div className="absolute -left-[5px] top-2.5 w-2 h-2 rounded-full bg-primary border border-background"></div>
                
                <h3 className="text-lg font-serif font-normal text-foreground mb-2">{ms.title}</h3>
                <p className="text-xs text-muted-foreground font-serif font-light leading-relaxed max-w-xl">{ms.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Team Section */}
        <section>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[10px] tracking-[0.2em] font-sans font-semibold text-muted-foreground uppercase">Collective</span>
            <h2 className="text-3xl font-serif text-foreground mt-2 leading-none">Meet the Visionaries</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="bg-card rounded-2xl overflow-hidden border border-border flex flex-col items-center p-6 text-center group hover:border-primary/50 transition-colors duration-500"
              >
                <div className="w-28 h-28 rounded-full overflow-hidden mb-6 border border-border shrink-0">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-full object-cover filter grayscale-[20%]"
                  />
                </div>
                <h3 className="text-base font-serif font-normal text-foreground">{member.name}</h3>
                <span className="text-[9px] text-muted-foreground tracking-widest uppercase font-semibold font-sans mt-1 mb-4">{member.role}</span>
                <p className="text-xs text-muted-foreground font-serif font-light leading-relaxed max-w-xs">{member.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
};
export default About;
