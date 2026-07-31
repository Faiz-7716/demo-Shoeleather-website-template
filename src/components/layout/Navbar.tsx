import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "motion/react";
import { Menu, X, Search, User, ShoppingBag } from "lucide-react";

const links = [
  { name: "Leather Products", path: "/collections" },
  { name: "Craftsmanship", path: "/craftsmanship" },
  { name: "About Ambur", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0;
    if (latest > 50) {
      setIsScrolled(true);
      if (latest > previous && latest > 200) {
        setIsHidden(true);
      } else {
        setIsHidden(false);
      }
    } else {
      setIsScrolled(false);
      setIsHidden(false);
    }
  });

  return (
    <>
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: isHidden ? "-100%" : 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="fixed top-0 left-0 right-0 z-50 flex flex-col transition-all duration-300"
      >
        <header
          className={`transition-all duration-300 w-full h-[80px] flex items-center border-b border-[var(--color-border)] ${
            isScrolled
              ? "bg-[var(--color-paper-white)]/80 backdrop-blur-xl shadow-sm"
              : "bg-[var(--color-paper-white)]"
          }`}
        >
          <div className="max-w-[1440px] w-full mx-auto px-6 lg:px-12 flex justify-between items-center">
            
            <div className="flex items-center gap-4 md:hidden">
              <button
                className="text-[var(--color-espresso)] hover:text-[var(--color-leather)] transition-colors"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle Menu"
              >
                {isMobileMenuOpen ? <X size={24} strokeWidth={1} /> : <Menu size={24} strokeWidth={1} />}
              </button>
            </div>

            <Link to="/" className="flex flex-col items-center md:items-start justify-center group flex-1 md:flex-none">
              <span className="font-serif text-2xl md:text-3xl tracking-wide text-[var(--color-espresso)] leading-none transition-opacity duration-300 group-hover:opacity-70">
                Ambur Heritage
              </span>
            </Link>

            <nav className="hidden md:flex items-center justify-center gap-8 lg:gap-12 flex-1">
              {links.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="relative group py-2"
                  >
                    <span className={`font-sans text-[11px] uppercase tracking-[0.15em] transition-colors ${
                      isActive ? "text-[var(--color-espresso)]" : "text-[var(--color-warm-gray)] group-hover:text-[var(--color-espresso)]"
                    }`}>
                      {link.name}
                    </span>
                    <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-[1px] bg-[var(--color-gold)] transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}></span>
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center justify-end gap-6 flex-shrink-0 text-[var(--color-espresso)]">
              <button className="hidden md:block hover:text-[var(--color-leather)] transition-colors" aria-label="Search">
                <Search size={20} strokeWidth={1} />
              </button>
              <Link to="/account" className="hidden md:block hover:text-[var(--color-leather)] transition-colors" aria-label="Account">
                <User size={20} strokeWidth={1} />
              </Link>
              <Link to="/cart" className="relative hover:text-[var(--color-leather)] transition-colors flex items-center gap-2 group" aria-label="Cart">
                <ShoppingBag size={20} strokeWidth={1} />
                <span className="absolute -top-2 -right-2 bg-[var(--color-espresso)] text-[var(--color-paper-white)] text-[9px] font-sans font-medium w-[18px] h-[18px] rounded-full flex items-center justify-center group-hover:bg-[var(--color-gold)] transition-colors">
                  0
                </span>
              </Link>
            </div>
          </div>
        </header>
      </motion.div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 left-0 right-0 bg-[var(--color-primary-bg)] z-40 pt-[100px] overflow-hidden flex flex-col md:hidden"
          >
            <nav className="flex flex-col px-6 py-8 gap-8 h-full overflow-y-auto">
              {links.map((link, i) => {
                const isActive = location.pathname === link.path;
                return (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 + 0.1 }}
                  >
                    <Link
                      to={link.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="group flex flex-col"
                    >
                      <span className={`font-serif text-3xl tracking-wide transition-colors ${
                        isActive ? "text-[var(--color-gold)]" : "text-[var(--color-espresso)]"
                      }`}>{link.name}</span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
