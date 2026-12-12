"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/shared/config/site";

export type NavMenuItemType = "route" | "contact";

export interface NavMenuItem {
  id: string;
  label: string;
  href: string;
  type: NavMenuItemType;
}

const menuItems: readonly NavMenuItem[] = [
  { id: "projects", label: "Projects", href: "/projects", type: "route" },
  { id: "experience", label: "Experience", href: "/experience", type: "route" },
  { id: "contact", label: "Contact", href: "/#contact", type: "contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const menuWrapperRef = useRef<HTMLDivElement | null>(null);
  const pillRef = useRef<HTMLDivElement | null>(null);
  const [isOverDark, setIsOverDark] = useState<boolean>(false);
  const [menuOpenPath, setMenuOpenPath] = useState<string | null>(null);
  const isMenuOpen = menuOpenPath === pathname;

  // Clear any cached dark class and handle top-scroll vs pending footer scroll
  useEffect(() => {
    document.documentElement.classList.remove("dark");
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    const pendingScroll = sessionStorage.getItem("pendingScroll");
    if (pendingScroll && pathname === "/") {
      sessionStorage.removeItem("pendingScroll");

      let attempts = 0;
      const scrollWhenReady = () => {
        const target = document.getElementById(pendingScroll);
        const isScrollLocked = document.body.style.overflow === "hidden";
        if (target && !isScrollLocked) {
          target.scrollIntoView({ behavior: "smooth" });
        } else if (attempts < 35) {
          attempts += 1;
          setTimeout(scrollWhenReady, 100);
        }
      };

      requestAnimationFrame(scrollWhenReady);
      return;
    }

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  // Switch pill and dropdown theme whenever the pill overlaps a dark section
  useEffect(() => {
    let rafId: number | null = null;

    const checkDarkOverlap = () => {
      if (!pillRef.current) return;
      const pillRect = pillRef.current.getBoundingClientRect();
      const pillCenterY = pillRect.top + pillRect.height / 2;
      const darkSections = document.querySelectorAll('[data-theme="dark"]');

      let overDark = false;
      for (const section of darkSections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= pillCenterY && rect.bottom >= pillCenterY) {
          overDark = true;
          break;
        }
      }
      setIsOverDark(overDark);
    };

    const onScrollOrResize = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        checkDarkOverlap();
        rafId = null;
      });
    };

    checkDarkOverlap();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [pathname]);

  // Close menu on outside click or Escape key
  useEffect(() => {
    if (!isMenuOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        menuWrapperRef.current &&
        event.target instanceof Node &&
        !menuWrapperRef.current.contains(event.target)
      ) {
        setMenuOpenPath(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpenPath(null);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  const handleLogoClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMenuOpenPath(null);

    if (pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.replaceState(null, "", window.location.pathname);
    } else {
      router.push("/");
    }
  };

  const handleMenuItemClick = (
    e: MouseEvent<HTMLAnchorElement>,
    item: NavMenuItem
  ) => {
    e.preventDefault();
    setMenuOpenPath(null);

    if (item.type === "contact") {
      if (pathname === "/") {
        const footer = document.getElementById("contact");
        if (footer) {
          footer.scrollIntoView({ behavior: "smooth" });
        }
      } else {
        sessionStorage.setItem("pendingScroll", "contact");
        router.push("/");
      }
      return;
    }

    if (pathname !== item.href) {
      router.push(item.href);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 pointer-events-none">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16 pt-4 sm:pt-5 md:pt-6 flex items-center justify-start">
        <div ref={menuWrapperRef} className="relative pointer-events-auto">
          {/* Top-Left Brand + Burger Pill */}
          <div
            ref={pillRef}
            className={`inline-flex items-center gap-3 sm:gap-4 rounded-full pl-2 pr-2 py-1.5 sm:pl-2.5 sm:pr-2.5 sm:py-2 backdrop-blur-md border transition-colors duration-300 select-none ${
              isOverDark
                ? "bg-neutral-900/85 border-white/15 text-white shadow-lg shadow-black/30"
                : "bg-white/85 border-slate-200/90 text-dark shadow-sm shadow-slate-900/5"
            }`}
          >
            {/* Brand Link: Logo + Name */}
            <Link
              href="/"
              onClick={handleLogoClick}
              className="group inline-flex items-center gap-2.5 rounded-full pr-1 focus:outline-none"
            >
              <span
                className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 transition-colors duration-300 ${
                  isOverDark
                    ? "bg-white/95"
                    : "bg-slate-100 border border-slate-200/80"
                }`}
              >
                <Image
                  src={siteConfig.logoPath}
                  alt="Marc Carmona logo"
                  width={20}
                  height={20}
                  className="w-4 h-4 sm:w-[18px] sm:h-[18px] object-contain"
                />
              </span>
              <span
                className={`font-primary font-semibold text-sm sm:text-[15px] tracking-tight whitespace-nowrap transition-colors duration-200 ${
                  isOverDark
                    ? "text-white group-hover:text-primary-light"
                    : "text-dark group-hover:text-primary"
                }`}
              >
                {siteConfig.name}
              </span>
            </Link>

            {/* Burger Menu Toggle */}
            <button
              type="button"
              onClick={() =>
                setMenuOpenPath((prev) => (prev === pathname ? null : pathname))
              }
              aria-label={
                isMenuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={isMenuOpen}
              aria-controls="navbar-burger-menu"
              className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex flex-col items-center justify-center gap-[4px] cursor-pointer transition-colors duration-200 active:scale-95 ${
                isOverDark
                  ? "text-white hover:bg-white/10"
                  : "text-dark hover:bg-slate-100"
              }`}
            >
              <span
                className={`w-4 h-[1.75px] bg-current rounded-full transition-all duration-300 origin-center ${
                  isMenuOpen ? "rotate-45 translate-y-[5.75px]" : ""
                }`}
              />
              <span
                className={`w-4 h-[1.75px] bg-current rounded-full transition-all duration-200 ${
                  isMenuOpen ? "opacity-0 scale-0" : ""
                }`}
              />
              <span
                className={`w-4 h-[1.75px] bg-current rounded-full transition-all duration-300 origin-center ${
                  isMenuOpen ? "-rotate-45 -translate-y-[5.75px]" : ""
                }`}
              />
            </button>
          </div>

          {/* Dropdown Menu (All Breakpoints) */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.nav
                id="navbar-burger-menu"
                aria-label="Primary navigation"
                initial={{ opacity: 0, y: -8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.97 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] as const }}
                className={`absolute top-full left-0 mt-2.5 w-56 sm:w-60 rounded-2xl p-2 backdrop-blur-xl border shadow-xl ${
                  isOverDark
                    ? "bg-neutral-900/95 border-white/15 shadow-black/40"
                    : "bg-white/95 border-slate-200/90 shadow-slate-900/10"
                }`}
              >
                <ul className="flex flex-col space-y-1">
                  {menuItems.map((item) => {
                    const isSelected =
                      item.type === "route" && pathname === item.href;

                    return (
                      <li key={item.id}>
                        <a
                          href={item.href}
                          onClick={(e) => handleMenuItemClick(e, item)}
                          className={`group flex items-center justify-between rounded-xl px-3.5 py-2.5 font-primary text-sm sm:text-[15px] tracking-wide select-none transition-colors duration-150 ${
                            isSelected
                              ? isOverDark
                                ? "bg-primary/20 text-primary-light font-bold"
                                : "bg-primary/8 text-primary font-bold"
                              : isOverDark
                                ? "text-neutral-200 hover:text-white hover:bg-white/10 font-semibold"
                                : "text-slate-700 hover:text-primary hover:bg-slate-100/80 font-semibold"
                          }`}
                        >
                          <span>{item.label}</span>
                          {isSelected ? (
                            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                          ) : item.type === "contact" ? (
                            <svg
                              className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 group-hover:translate-y-0.5 transition-all"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M7 7l10 10" />
                              <path d="M17 7v10H7" />
                            </svg>
                          ) : null}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
