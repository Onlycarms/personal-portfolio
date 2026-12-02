"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ContactModal } from "@/components/ui/ContactModal";

const navLinks = [
  { id: "projects", label: "Projects", href: "/projects" },
  { id: "experience", label: "Experience", href: "/experience" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  // Ensure any previously cached dark class on <html> is cleared and track scroll position
  useEffect(() => {
    document.documentElement.classList.remove("dark");

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);

    if (pathname !== href) {
      router.push(href);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);

    if (pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.replaceState(null, "", window.location.pathname);
    } else {
      router.push("/");
    }
  };

  return (
    <>
      {/* ========================================================================= */}
      {/* Layer 1: Sticky Floating Corners (Name on Left, Let's Talk on Right)      */}
      {/* Stays fixed while page content and center links scroll underneath         */}
      {/* ========================================================================= */}
      <header className="fixed top-0 inset-x-0 z-50 pointer-events-none">
        <div className="w-full px-4 sm:px-6 md:px-8 lg:px-10 h-16 md:h-20 flex items-center justify-between">
          {/* Left: Brand Name */}
          <Link
            href="/"
            onClick={handleLogoClick}
            className={`pointer-events-auto group inline-flex items-center cursor-pointer select-none px-4 py-2 rounded-full border transition-all duration-300 ${
              isScrolled
                ? "bg-white/90 backdrop-blur-md border-gray-200/80 shadow-sm"
                : "bg-transparent border-transparent shadow-none"
            }`}
          >
            <div className="text-base font-primary font-extrabold tracking-wider flex items-center gap-1.5">
              <span className="text-dark group-hover:text-gray-600 transition-colors duration-200">
                MARC
              </span>
              <span className="text-primary group-hover:text-primary-dark transition-colors duration-200">
                CARMONA
              </span>
            </div>
          </Link>

          {/* Right: Let's Talk CTA + Mobile Menu Button */}
          <div className="pointer-events-auto flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsContactModalOpen(true);
              }}
              className="inline-flex items-center justify-center rounded-full bg-primary hover:bg-primary-dark text-white font-primary font-semibold text-xs sm:text-sm px-4 py-2 md:px-6 md:py-2.5 shadow-md shadow-primary/25 hover:shadow-lg hover:shadow-primary/35 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
            >
              Let&apos;s Talk
            </button>

            {/* Mobile Hamburger Toggle (Visible below md) */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="md:hidden w-9 h-9 rounded-full bg-white/90 backdrop-blur-md border border-gray-200/80 shadow-xs flex flex-col items-center justify-center gap-1 text-dark transition-all cursor-pointer active:scale-95"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
            >
              <span
                className={`w-4 h-0.5 bg-current rounded-full transition-all duration-300 transform origin-center ${
                  isMobileMenuOpen ? "rotate-45 translate-y-1.5" : ""
                }`}
              />
              <span
                className={`w-4 h-0.5 bg-current rounded-full transition-all duration-300 ${
                  isMobileMenuOpen ? "opacity-0 scale-0" : ""
                }`}
              />
              <span
                className={`w-4 h-0.5 bg-current rounded-full transition-all duration-300 transform origin-center ${
                  isMobileMenuOpen ? "-rotate-45 -translate-y-1.5" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* ========================================================================= */}
      {/* Layer 2: Center Navigation Links (Discord Scroll Behavior)                */}
      {/* Positioned at the top of the document so links scroll up with the page    */}
      {/* ========================================================================= */}
      <nav
        aria-label="Primary navigation"
        className="hidden md:flex absolute top-0 inset-x-0 h-20 z-40 items-center justify-center pointer-events-none"
      >
        <ul className="pointer-events-auto flex items-center gap-8 lg:gap-10">
          {navLinks.map((link) => {
            const isSelected = pathname === link.href;

            return (
              <li key={link.id}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative inline-flex items-center font-primary text-sm tracking-wide transition-colors duration-200 select-none py-1 ${
                    isSelected
                      ? "text-primary font-bold"
                      : "text-gray-700 hover:text-primary font-semibold"
                  }`}
                >
                  <span>{link.label}</span>
                  {isSelected && (
                    <span className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-primary rounded-full" />
                  )}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* ========================================================================= */}
      {/* Mobile Dropdown Menu (Visible below md)                                   */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Subtle click-outside backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="md:hidden fixed inset-0 z-40 bg-black/10 backdrop-blur-[1px]"
            />

            <motion.nav
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="md:hidden fixed top-18 left-5 right-5 z-50 bg-white/95 backdrop-blur-xl border border-gray-200/90 shadow-xl rounded-2xl p-3"
            >
              <ul className="flex flex-col space-y-1">
                {navLinks.map((link) => {
                  const isSelected = pathname === link.href;

                  return (
                    <li key={link.id}>
                      <a
                        href={link.href}
                        onClick={(e) => handleNavClick(e, link.href)}
                        className={`flex items-center justify-between text-base font-primary tracking-wide transition-colors duration-150 select-none py-2.5 px-3.5 rounded-xl ${
                          isSelected
                            ? "text-primary font-bold bg-primary/5"
                            : "text-gray-700 hover:text-primary font-semibold hover:bg-gray-100/70"
                        }`}
                      >
                        <span>{link.label}</span>
                        {isSelected && (
                          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </motion.nav>
          </>
        )}
      </AnimatePresence>

      {/* Contact Modal triggered by Header "Let's Talk" CTA */}
      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
      />
    </>
  );
}
