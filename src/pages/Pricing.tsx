import { Link } from "react-router-dom";
import { Check, X, Camera } from "lucide-react";
import { pricingPackages } from "../data/mockData";
import { motion } from "framer-motion";

export const Pricing = () => {
  return (
    <div className="bg-background text-foreground min-h-screen pt-32 pb-24 px-6 md:px-8 select-none">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] tracking-[0.2em] font-sans font-semibold text-muted-foreground uppercase">Tiers & Packages</span>
          <h1 className="text-4xl md:text-6xl font-serif mt-3 text-foreground tracking-tight">Flexible Pricing</h1>
          <p className="text-sm text-muted-foreground mt-4 leading-relaxed font-serif font-light">
            Choose a luxury package that matches the scale of your production. All options include high-definition color-graded files.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch mb-20">
          {pricingPackages.map((pkg, index) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className={`bg-card rounded-2xl border flex flex-col justify-between p-8 relative overflow-hidden transition-all duration-500 ${
                pkg.popular
                  ? "border-primary shadow-sm shadow-primary/10"
                  : "border-border hover:border-primary/50"
              }`}
            >
              {pkg.popular && (
                <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-[8px] font-bold tracking-widest uppercase px-3.5 py-1.5 rounded-bl-2xl">
                  Recommended
                </div>
              )}

              <div>
                {/* Package Name */}
                <span className="text-[10px] tracking-widest uppercase text-muted-foreground font-sans font-semibold">
                  {pkg.name} Tier
                </span>
                
                {/* Package Price */}
                <div className="flex items-baseline gap-1 mt-4 mb-6">
                  <span className="text-4xl md:text-5xl font-serif font-light text-foreground">{pkg.price}</span>
                  <span className="text-xs text-muted-foreground font-serif font-light">/ session</span>
                </div>

                <div className="h-[1px] bg-border w-full mb-6"></div>

                {/* Core Specifications */}
                <ul className="flex flex-col gap-4 text-xs font-light text-muted-foreground font-serif">
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-primary stroke-[1.5] shrink-0" />
                    <span>Duration: <strong className="text-foreground font-normal">{pkg.duration}</strong></span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-primary stroke-[1.5] shrink-0" />
                    <span>{pkg.editedPhotos} edited files</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-primary stroke-[1.5] shrink-0" />
                    <span>Album: <strong className="text-foreground font-normal">{pkg.album}</strong></span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-primary stroke-[1.5] shrink-0" />
                    <span>Delivery in {pkg.deliveryTime}</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    {pkg.drone ? (
                      <Check className="w-4 h-4 text-primary stroke-[1.5] shrink-0" />
                    ) : (
                      <X className="w-4 h-4 text-neutral-700 shrink-0" />
                    )}
                    <span className={pkg.drone ? "text-foreground" : "text-muted-foreground/60"}>Drone Aerials Included</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    {pkg.cinematicReel ? (
                      <Check className="w-4 h-4 text-primary stroke-[1.5] shrink-0" />
                    ) : (
                      <X className="w-4 h-4 text-neutral-700 shrink-0" />
                    )}
                    <span className={pkg.cinematicReel ? "text-foreground" : "text-muted-foreground/60"}>Cinematic Reel Video</span>
                  </li>
                </ul>
              </div>

              {/* Package Actions */}
              <Link
                to="/booking"
                state={{ selectedPackage: pkg.name }}
                className={`w-full py-3.5 mt-8 text-center text-[10px] font-sans font-semibold tracking-widest uppercase rounded-full transition-colors duration-300 border ${
                  pkg.popular
                    ? "bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground border-primary"
                    : "bg-card hover:bg-primary hover:text-primary-foreground border-border text-foreground"
                }`}
              >
                Choose {pkg.name}
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Studio Brand Promise banner */}
        <div className="bg-card border border-border rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-background rounded-full flex items-center justify-center shrink-0 border border-border">
              <Camera className="w-4 h-4 text-primary stroke-[1.5]" />
            </div>
            <div>
              <h3 className="text-base font-serif font-normal text-foreground">Need a Custom Shoot Framework?</h3>
              <p className="text-xs text-muted-foreground mt-1 font-serif font-light leading-relaxed">
                If you have a complex enterprise project, remote destination request, or custom editorial layouts, let's talk.
              </p>
            </div>
          </div>
          <Link
            to="/contact"
            className="px-6 py-3 border border-border hover:border-primary hover:text-primary-foreground hover:bg-primary text-foreground font-sans font-semibold rounded-full transition-all duration-300 text-[10px] tracking-widest uppercase shrink-0"
          >
            Request Custom Quote
          </Link>
        </div>

      </div>
    </div>
  );
};
export default Pricing;
