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
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 72);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* ── Floating / Glass Navbar ─────────────────────────── */}
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? "pt-0"
            : "pt-5 px-5"
        }`}
      >
        <nav
          className={`
            flex items-center justify-between select-none transition-all duration-500
            ${scrolled
              ? "px-8 py-4 bg-[rgba(0,0,0,0.72)] backdrop-blur-[20px] border-b border-[rgba(255,255,255,0.06)] shadow-[0_8px_40px_rgba(0,0,0,0.55)]"
              : "px-6 py-3 max-w-5xl mx-auto bg-[rgba(0,0,0,0.35)] backdrop-blur-[16px] border border-[rgba(255,255,255,0.08)] rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.40)]"
            }
          `}
        >
          {/* Left Side: Logo & Desktop Links Group */}
          <div className="flex items-center gap-6 lg:gap-12 xl:gap-16">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-2.5 text-white shrink-0 group"
            >
              <div className="relative">
                <Camera className="w-[18px] h-[18px] text-[#E10600] stroke-[1.5] transition-transform duration-300 group-hover:scale-110" />
                <motion.div
                  className="absolute inset-0 rounded-full bg-[#E10600]"
                  animate={{ scale: [1, 1.8, 1], opacity: [0.3, 0, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
              <span className="font-serif font-light text-sm tracking-[0.2em] uppercase text-white">
                SHIVAM STUDIO
              </span>
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-7">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.label}
                    to={link.path}
                    className="relative group text-[11px] tracking-[0.15em] uppercase font-sans font-medium transition-colors duration-300"
                  >
                    <span className={isActive ? "text-[#E10600]" : "text-[#A5A5A5] group-hover:text-white"}>
                      {link.label}
                    </span>
                    {/* Underline animation */}
                    <span className={`absolute -bottom-1 left-0 h-[1px] bg-[#E10600] transition-all duration-350 ease-out ${isActive ? "w-full" : "w-0 group-hover:w-full"}`} />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Desktop Right Actions */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            {/* Search */}
            <div className="hidden md:flex items-center bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.08)] rounded-full px-3.5 py-2 w-40 gap-2 group transition-all duration-300 focus-within:border-[rgba(225,6,0,0.4)] focus-within:bg-[rgba(225,6,0,0.04)]">
              <Search className="w-3.5 h-3.5 text-[#A5A5A5] group-focus-within:text-[#E10600] transition-colors shrink-0" />
              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent border-none outline-none text-xs text-white placeholder-[#555] w-full font-sans"
              />
            </div>

            <Link
              to="/contact"
              className="text-[#A5A5A5] hover:text-[#E10600] p-1.5 transition-colors duration-300"
              aria-label="Contact"
            >
              <User className="w-4 h-4 stroke-[1.5]" />
            </Link>

            <Link
              to="/booking"
              className="px-5 py-2.5 bg-[#E10600] hover:bg-[#FF2B2B] text-white font-sans text-[10px] tracking-[0.15em] uppercase rounded-full transition-all duration-300 font-bold shadow-[0_0_20px_rgba(225,6,0,0.35)] hover:shadow-[0_0_30px_rgba(225,6,0,0.55)] hover:scale-[1.03] active:scale-[0.97]"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile Actions */}
          <div className="flex md:hidden items-center gap-3">
            <Link
              to="/booking"
              className="px-4 py-2 bg-[#E10600] hover:bg-[#FF2B2B] text-white font-sans text-[9px] tracking-[0.15em] uppercase rounded-full font-bold shadow-[0_0_12px_rgba(225,6,0,0.35)]"
            >
              Book
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-[#E10600] transition-colors duration-300 p-1"
              aria-label="Toggle Menu"
            >
              <AnimatePresence mode="wait">
                {isOpen ? (
                  <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <X className="w-5 h-5 stroke-[1.5]" />
                  </motion.div>
                ) : (
                  <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <Menu className="w-5 h-5 stroke-[1.5]" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </nav>
      </motion.header>

      {/* ── Mobile Drawer ────────────────────────────────────── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-5 top-[88px] z-40 bg-[rgba(18,18,18,0.96)] backdrop-blur-[24px] border border-[rgba(255,255,255,0.08)] rounded-2xl md:hidden py-7 px-6 flex flex-col gap-5 shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link, i) => {
                const isActive = location.pathname === link.path;
                return (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.3 }}
                  >
                    <Link
                      to={link.path}
                      className={`flex items-center gap-3 text-[11px] tracking-[0.18em] uppercase font-medium font-sans transition-colors duration-200 ${
                        isActive ? "text-[#E10600]" : "text-[#A5A5A5] hover:text-white"
                      }`}
                    >
                      {isActive && <div className="w-4 h-[1px] bg-[#E10600]" />}
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <div className="h-px bg-[rgba(255,255,255,0.07)]" />

            <div className="flex items-center bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.08)] rounded-full px-4 py-2.5 gap-2">
              <Search className="w-4 h-4 text-[#A5A5A5] shrink-0" />
              <input
                type="text"
                placeholder="Search gallery..."
                className="bg-transparent border-none outline-none text-xs text-white placeholder-[#555] w-full font-sans"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
export default Navbar;
