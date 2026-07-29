import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Search, Camera, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Portfolio", path: "/portfolio" },
  { label: "Services", path: "/services" },
  { label: "Pricing", path: "/pricing" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <>
      {/* Floating Wrapper */}
      <div className="fixed top-6 left-0 right-0 z-50 px-6 flex justify-center pointer-events-none">
        <motion.nav
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="w-full max-w-5xl bg-[#0d0d0d] border border-white/12 rounded-full px-6 py-2.5 flex items-center justify-between pointer-events-auto select-none"
        >
          {/* Logo on Left */}
          <Link
            to="/"
            className="flex items-center gap-2 text-white font-bold tracking-tight group shrink-0"
          >
            <Camera className="w-4 h-4 text-white stroke-[1.5]" />
            <span className="font-serif font-light text-sm tracking-widest uppercase">SHIVAM STUDIO</span>
          </Link>

          {/* Centered Navigation Links (Desktop) */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.label}
                  to={link.path}
                  className={`text-[11px] tracking-widest uppercase font-sans font-medium transition-colors duration-300 ${
                    isActive ? "text-white" : "text-[#9a9796] hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Centered Search (Desktop) */}
          <div className="hidden md:flex items-center bg-[#161616] border border-white/8 rounded-full px-3 py-1.5 w-40 lg:w-48 gap-2 group">
            <Search className="w-3.5 h-3.5 text-[#9a9796] group-focus-within:text-white transition-colors" />
            <input
              type="text"
              placeholder="Search gallery..."
              className="bg-transparent border-none outline-none text-xs text-white placeholder-neutral-500 w-full font-sans font-light"
            />
          </div>

          {/* Actions on Right */}
          <div className="hidden md:flex items-center gap-4 shrink-0">
            <Link
              to="/contact"
              className="text-[#9a9796] hover:text-white p-1 transition-colors"
              aria-label="Account Login"
            >
              <User className="w-4 h-4 stroke-[1.5]" />
            </Link>
            <Link
              to="/booking"
              className="px-4 py-2 bg-white hover:bg-neutral-200 text-[#0d0d0d] font-sans text-[10px] tracking-widest uppercase rounded-full transition-colors duration-300 font-semibold"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile Toggle */}
          <div className="flex md:hidden items-center gap-3">
            <Link
              to="/booking"
              className="px-3.5 py-1.5 bg-white text-[#0d0d0d] font-sans text-[9px] tracking-widest uppercase rounded-full font-semibold"
            >
              Book
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-neutral-300 transition-colors"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-5 h-5 stroke-[1.5]" /> : <Menu className="w-5 h-5 stroke-[1.5]" />}
            </button>
          </div>
        </motion.nav>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-6 top-24 z-40 bg-[#0d0d0d] border border-white/12 rounded-2xl md:hidden py-6 px-6 flex flex-col gap-4 shadow-md"
          >
            <div className="flex flex-col gap-3.5">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.label}
                    to={link.path}
                    className={`text-xs tracking-widest uppercase font-medium font-sans ${
                      isActive ? "text-white" : "text-[#9a9796] hover:text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
            
            <div className="h-[1px] bg-white/10 w-full"></div>
            
            {/* Search Input for Mobile */}
            <div className="flex items-center bg-[#161616] border border-white/8 rounded-full px-3.5 py-2 w-full gap-2">
              <Search className="w-4 h-4 text-[#9a9796]" />
              <input
                type="text"
                placeholder="Search gallery..."
                className="bg-transparent border-none outline-none text-xs text-white placeholder-neutral-500 w-full font-sans"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
export default Navbar;
