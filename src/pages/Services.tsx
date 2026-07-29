import { Link } from "react-router-dom";
import { Clock, Check, Sparkles } from "lucide-react";
import { servicesData } from "../data/mockData";
import { motion } from "framer-motion";

export const Services = () => {
  return (
    <div className="bg-background text-foreground min-h-screen pt-32 pb-24 px-6 md:px-8 select-none">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-[10px] tracking-[0.2em] font-sans font-semibold text-muted-foreground uppercase flex items-center justify-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-primary" /> Studio Sessions
          </span>
          <h1 className="text-4xl md:text-6xl font-serif mt-3 text-foreground tracking-tight">Our Services</h1>
          <p className="text-sm text-muted-foreground mt-4 leading-relaxed font-serif font-light">
            Luxury photography sessions tailored to document your personal milestones, creative lookbooks, or premium commercial projects.
          </p>
        </div>

        {/* Services Grid - 3-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (index % 3) * 0.08 }}
              className="bg-card rounded-2xl overflow-hidden border border-border flex flex-col justify-between hover:border-primary/50 transition-colors duration-500 group"
            >
              {/* Edge-to-Edge Image */}
              <div className="relative aspect-[4/3] overflow-hidden shrink-0 border-b border-border">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102 filter grayscale-[10%]"
                />
                <div className="absolute top-4 right-4 bg-card border border-border text-foreground font-sans font-semibold text-[10px] tracking-widest uppercase px-3 py-1.5 rounded-full">
                  {service.price}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 md:p-8 flex-grow flex flex-col justify-between bg-card">
                <div>
                  <div className="flex items-center gap-2 text-muted-foreground text-[10px] mb-3 font-semibold font-sans uppercase">
                    <Clock className="w-3.5 h-3.5 text-primary stroke-[1.5]" />
                    <span>Duration: {service.duration}</span>
                  </div>
                  
                  <h3 className="text-xl font-serif text-foreground font-normal mb-5 leading-none">
                    {service.title}
                  </h3>

                  {/* Features List */}
                  <ul className="flex flex-col gap-2.5 mb-8 text-xs font-light text-muted-foreground font-serif">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <Check className="w-3.5 h-3.5 text-primary stroke-[1.5] shrink-0 mt-0.5" />
                        <span className="leading-snug">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Booking Link */}
                <Link
                  to="/booking"
                  state={{ selectedService: service.title }}
                  className="w-full py-3.5 text-center text-[10px] font-sans font-semibold tracking-widest uppercase bg-card text-foreground hover:bg-primary hover:text-primary-foreground rounded-full transition-colors duration-300 border border-border"
                >
                  Book Now
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
};
export default Services;
