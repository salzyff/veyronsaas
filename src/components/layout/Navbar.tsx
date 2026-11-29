import React from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Logo, Wordmark } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { NAV_LINKS } from "@/data/nav";
import { cn } from "@/lib/utils";

export const Navbar = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  const toggleMenu = () => {
    const next = !isOpen;
    setIsOpen(next);
    document.body.style.overflow = next ? "hidden" : "";
  };

  const closeMenu = () => {
    setIsOpen(false);
    document.body.style.overflow = "";
  };

  // Establish the hairline only once the page has moved.
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  React.useEffect(() => {
    if (!isOpen) return;
    const handleClick = (e: MouseEvent) => {
      const target = e.target as Node;
      const nav = document.querySelector("nav");
      if (nav && !nav.contains(target)) closeMenu();
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [isOpen]);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 bg-ivory/85 backdrop-blur-md transition-colors duration-300",
        scrolled || isOpen ? "border-b border-midnight/12" : "border-b border-transparent"
      )}
      aria-label="Main navigation"
    >
      <div className="container-section">
        <div className="flex h-20 items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-3 text-midnight"
            aria-label="VAYRON Technologies homepage"
          >
            <Logo className="h-6 w-7" />
            <Wordmark className="text-[13px]" />
          </Link>

          <div className="hidden items-center gap-10 md:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  "text-[13px] font-heading font-medium tracking-tight transition-colors duration-300",
                  location.pathname === link.href
                    ? "text-midnight"
                    : "text-midnight/55 hover:text-midnight"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/contact">
              <Button variant="solid" className="px-5 py-2.5">
                Start a Project
              </Button>
            </Link>
          </div>

          <button
            onClick={toggleMenu}
            className="-mr-2 p-2 text-midnight/70 hover:text-midnight rounded-none focus-visible:ring-2 focus-visible:ring-champagne md:hidden"
            aria-expanded={isOpen}
            aria-label="Toggle navigation menu"
            aria-controls="mobile-menu"
          >
            {isOpen ? <X size={20} strokeWidth={1.75} /> : <Menu size={20} strokeWidth={1.75} />}
            <span className="sr-only">{isOpen ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-midnight/12 bg-ivory md:hidden"
            id="mobile-menu"
            role="menu"
          >
            <div className="container-section py-4">
              {NAV_LINKS.map((link, i) => (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={closeMenu}
                  role="menuitem"
                  className={cn(
                    "flex items-baseline gap-4 border-b border-midnight/8 py-5 font-heading text-lg font-semibold tracking-tight",
                    location.pathname === link.href
                      ? "text-midnight"
                      : "text-midnight/70"
                  )}
                >
                  <span className="text-[10px] font-bold tracking-widest text-champagne">
                    0{i + 1}
                  </span>
                  {link.name}
                </Link>
              ))}
              <div className="pt-6 pb-2">
                <Link to="/contact" onClick={closeMenu}>
                  <Button variant="solid" className="w-full">
                    Start a Project
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};