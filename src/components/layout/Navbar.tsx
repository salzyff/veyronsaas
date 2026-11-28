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

  // Toggle menu and prevent body scroll when open
  const toggleMenu = () => {
    const next = !isOpen;
    setIsOpen(next);
    document.body.style.overflow = next ? "hidden" : "";
  };

  const closeMenu = () => {
    setIsOpen(false);
    document.body.style.overflow = "";
  };

  // Close on Escape
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Close when clicking outside the menu
  React.useEffect(() => {
    if (!isOpen) return;
    const handleClick = (e: MouseEvent) => {
      const target = e.target as Node;
      const nav = document.querySelector("nav");
      if (nav && !nav.contains(target)) {
        closeMenu();
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [isOpen]);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-midnight/80 backdrop-blur-md"
      aria-label="Main navigation"
    >
      <div className="container-section">
        <div className="flex items-center justify-between py-4">
          <Link
            to="/"
            className="flex items-center gap-3"
            aria-label="VAYRON Technologies homepage"
          >
            <Logo className="w-7 h-6 md:w-8 md:h-7" />
            <Wordmark className="text-sm md:text-base" />
          </Link>

          <div className="hidden md:flex items-center gap-8 text-small font-medium">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  "text-slate-300 hover:text-ivory transition-colors",
                  location.pathname === link.href ? "text-champagne" : ""
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/contact">
              <Button variant="ghost" asChild={false}>
                Start a Project
              </Button>
            </Link>
          </div>

          <button
            onClick={toggleMenu}
            className="md:hidden p-2 text-slate-300 hover:text-ivory rounded-none focus-visible:ring-2 focus-visible:ring-champagne"
            aria-expanded={isOpen}
            aria-label="Toggle navigation menu"
            aria-controls="mobile-menu"
          >
            {isOpen ? <X size={20} strokeWidth={2} /> : <Menu size={20} strokeWidth={2} />}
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
            className="md:hidden border-t border-white/5 bg-midnight"
            id="mobile-menu"
            role="menu"
          >
            <div className="px-6 py-6 space-y-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={closeMenu}
                  role="menuitem"
                  className={cn(
                    "block py-3 text-base font-medium",
                    location.pathname === link.href ? "text-champagne" : "text-slate-300 hover:text-ivory"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4">
                <Button variant="primary" className="w-full" asChild={false} onClick={closeMenu}>
                  Start a Project
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
