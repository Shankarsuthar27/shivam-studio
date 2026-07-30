import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  Search,
  Camera,
  User,
  Home as HomeIcon,
  Grid2X2,
  Briefcase,
  FileText,
  Users,
  Mail,
  ChevronDown
} from "lucide-react";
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

  // Mobile menu items mapping
  const mobileMenuItems = [
    {
      label: "Home",
      icon: <HomeIcon className="w-5 h-5 shrink-0" />,
      path: "/",
    },
    {
      label: "Portfolio",
      icon: <Grid2X2 className="w-5 h-5 shrink-0" />,
      submenu: [
        { label: "Weddings", path: "/portfolio?cat=Weddings" },
        { label: "Portraits", path: "/portfolio?cat=Portraits" },
        { label: "Fashion", path: "/portfolio?cat=Fashion" },
        { label: "Commercial", path: "/portfolio?cat=Commercial" },
      ],
    },
    {
      label: "Services",
      icon: <Briefcase className="w-5 h-5 shrink-0" />,
      path: "/services",
    },
    {
      label: "Pages",
      icon: <FileText className="w-5 h-5 shrink-0" />,
      submenu: [
        { label: "Pricing", path: "/pricing" },
        { label: "Gallery", path: "/gallery" },
        { label: "Testimonials", path: "/#testimonials" },
        { label: "FAQ", path: "/#faq" },
      ],
    },
    {
      label: "About",
      icon: <Users className="w-5 h-5 shrink-0" />,
      submenu: [
        { label: "Our Story", path: "/about" },
        { label: "Team", path: "/about#team" },
        { label: "Awards", path: "/about#awards" },
      ],
    },
    {
      label: "Contact",
      icon: <Mail className="w-5 h-5 shrink-0" />,
      submenu: [
        { label: "Contact Us", path: "/contact" },
        { label: "Book Session", path: "/booking" },
        { label: "Location", path: "/contact#location" },
      ],
    },
  ];

  // Accordion open/close state
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    mobileMenuItems.forEach((item) => {
      if (item.submenu) {
        const hasActiveChild = item.submenu.some(sub => location.pathname === sub.path);
        if (hasActiveChild) {
          initial[item.label] = true;
        }
      }
    });
    return initial;
  });

  const toggleExpand = (label: string) => {
    setExpandedItems((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // ESC key close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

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
              : "px-6 py-3 max-w-6xl mx-auto bg-[rgba(0,0,0,0.35)] backdrop-blur-[16px] border border-[rgba(255,255,255,0.08)] rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.40)]"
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
          <div className="hidden md:flex items-center gap-5 shrink-0">
            {/* Search */}
            <div className="hidden md:flex items-center bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] hover:border-white/15 rounded-full px-3.5 py-1.5 w-36 focus-within:w-52 gap-2 group transition-all duration-350 ease-out focus-within:border-[#E10600]/40 focus-within:bg-[rgba(225,6,0,0.03)] shadow-sm shrink-0">
              <Search className="w-3.5 h-3.5 text-[#A5A5A5] group-hover:text-white group-focus-within:text-[#E10600] transition-colors shrink-0" />
              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent border-none outline-none text-[11px] text-white placeholder-[#8B8B8B] w-full font-sans font-light"
              />
            </div>

            <Link
              to="/contact"
              className="text-[#A5A5A5] hover:text-[#E10600] p-1.5 transition-colors duration-300 shrink-0"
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

      {/* ── Mobile Drawer (Off-Canvas Menu) ────────────────────── */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop Blur & Semi-transparent overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
              onClick={() => setIsOpen(false)}
            />

            {/* Left Side Drawer panel */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="fixed top-0 left-0 bottom-0 z-50 w-[85vw] max-w-[380px] bg-[#121212] border-r border-white/5 rounded-r-3xl shadow-[5px_0_30px_rgba(0,0,0,0.6)] md:hidden flex flex-col pt-[env(safe-area-inset-top,24px)] pb-[env(safe-area-inset-bottom,24px)] overflow-y-auto"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-white/5">
                <button
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2 text-[#8B8B8B] hover:text-white group transition-colors duration-300"
                >
                  <span className="text-[10px] tracking-widest uppercase font-semibold font-sans">Close</span>
                  <X className="w-4 h-4 transition-transform duration-300 group-hover:rotate-90 text-white" />
                </button>
              </div>

              {/* Navigation Section */}
              <div className="flex-grow py-6 flex flex-col gap-6">
                <div className="px-6">
                  <span className="text-[10px] tracking-[0.2em] font-sans font-bold text-[#8B8B8B] uppercase">
                    Navigation
                  </span>
                </div>

                {/* Items List */}
                <div className="flex flex-col">
                  {mobileMenuItems.map((item) => {
                    const hasSubmenu = !!item.submenu;
                    const isExpanded = !!expandedItems[item.label];
                    const isRouteActive = item.path ? location.pathname === item.path : false;
                    const isChildRouteActive = hasSubmenu
                      ? item.submenu.some(sub => location.pathname === sub.path)
                      : false;
                    const isActive = isRouteActive || isChildRouteActive;

                    return (
                      <div key={item.label} className="border-b border-white/5">
                        {/* Parent Row */}
                        {hasSubmenu ? (
                          <button
                            onClick={() => toggleExpand(item.label)}
                            className={`w-full flex items-center gap-3.5 px-6 py-4 relative text-left transition-colors duration-250 ${
                              isActive ? "bg-[#181818] text-white" : "text-[#8B8B8B] hover:bg-[#181818]/40 hover:text-white"
                            }`}
                          >
                            {/* Active left indicator bar */}
                            {isActive && <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#E10600]" />}
                            
                            {/* Icon */}
                            <span className={isActive ? "text-[#E10600]" : "text-[#8B8B8B] transition-colors group-hover:text-[#E10600]"}>
                              {item.icon}
                            </span>
                            
                            {/* Label */}
                            <span className="text-base font-sans font-medium tracking-[0.5px]">
                              {item.label}
                            </span>

                            {/* Down arrow */}
                            <ChevronDown
                              className={`w-4 h-4 ml-auto text-[#8B8B8B] transition-transform duration-300 ${
                                isExpanded ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                        ) : (
                          <Link
                            to={item.path || "/"}
                            className={`flex items-center gap-3.5 px-6 py-4 relative transition-colors duration-250 ${
                              isActive ? "bg-[#181818] text-white" : "text-[#8B8B8B] hover:bg-[#181818]/40 hover:text-white"
                            }`}
                          >
                            {/* Active left indicator bar */}
                            {isActive && <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#E10600]" />}
                            
                            {/* Icon */}
                            <span className={isActive ? "text-[#E10600]" : "text-[#8B8B8B] transition-colors group-hover:text-[#E10600]"}>
                              {item.icon}
                            </span>
                            
                            {/* Label */}
                            <span className="text-base font-sans font-medium tracking-[0.5px]">
                              {item.label}
                            </span>
                          </Link>
                        )}

                        {/* Accordion Submenu */}
                        {hasSubmenu && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={isExpanded ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="overflow-hidden bg-[#161616]/60 flex flex-col"
                          >
                            <div className="py-2.5 pl-14 pr-6 flex flex-col gap-2.5 border-l border-white/5 ml-6 my-1">
                              {item.submenu?.map((sub) => {
                                const isSubActive = location.pathname === sub.path;
                                return (
                                  <Link
                                    key={sub.label}
                                    to={sub.path}
                                    className={`text-sm py-1.5 font-sans transition-colors duration-250 ${
                                      isSubActive ? "text-[#E10600] font-medium" : "text-[#8B8B8B] hover:text-white"
                                    }`}
                                  >
                                    {sub.label}
                                  </Link>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Drawer Footer */}
              <div className="p-6 border-t border-white/5 flex flex-col gap-4 mt-auto">
                {/* Search */}
                <div className="flex items-center bg-[#181818] border border-white/5 focus-within:border-[#E10600]/40 focus-within:bg-[rgba(225,6,0,0.02)] rounded-full px-4 py-2 gap-2.5 group transition-colors duration-300">
                  <Search className="w-4 h-4 text-[#8B8B8B] group-focus-within:text-[#E10600] transition-colors shrink-0" />
                  <input
                    type="text"
                    placeholder="Search gallery..."
                    className="bg-transparent border-none outline-none text-xs text-white placeholder-neutral-600 focus:placeholder-neutral-500 w-full font-sans font-light"
                  />
                </div>
                <div className="text-center">
                  <span className="text-[9px] tracking-[0.25em] text-[#8B8B8B] uppercase font-sans font-bold">
                    SHIVAM STUDIO • © {new Date().getFullYear()}
                  </span>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
export default Navbar;
