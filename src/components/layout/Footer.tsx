import { Link } from "react-router-dom";
import { Camera, Mail, Phone, MapPin } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-card text-muted-foreground border-t border-border pt-16 pb-8 px-6 md:px-8 font-serif">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
        
        {/* Brand */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2 text-white font-bold tracking-tight">
            <Camera className="w-4.5 h-4.5 text-white stroke-[1.5]" />
            <span className="font-serif font-light text-sm tracking-widest uppercase">SHIVAM STUDIO</span>
          </div>
          <p className="text-sm font-light leading-relaxed max-w-sm">
            Curated art and photographic documentation capturing form, silhouette, and the quiet spaces between.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-col gap-3">
          <h4 className="text-white text-xs font-semibold tracking-widest uppercase font-sans">Index</h4>
          <div className="grid grid-cols-2 gap-2 text-sm font-light">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <Link to="/portfolio" className="hover:text-white transition-colors">Portfolio</Link>
            <Link to="/services" className="hover:text-white transition-colors">Services</Link>
            <Link to="/pricing" className="hover:text-white transition-colors">Pricing</Link>
            <Link to="/about" className="hover:text-white transition-colors">About</Link>
            <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
          </div>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col gap-3">
          <h4 className="text-white text-xs font-semibold tracking-widest uppercase font-sans">Contact</h4>
          <div className="flex flex-col gap-3 text-sm font-light">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-white mt-0.5 shrink-0 stroke-[1.5]" />
              <span className="leading-snug">104 Fifth Avenue, Suite 1200, New York, NY 10011</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-white shrink-0 stroke-[1.5]" />
              <span>+1 (212) 555-0199</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-white shrink-0 stroke-[1.5]" />
              <span>hello@shivamstudio.com</span>
            </div>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-light text-muted-foreground/60 font-sans">
        <span>© {new Date().getFullYear()} Shivam Studio. Restrained & Image-First.</span>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
