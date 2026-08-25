"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { playHoverSound, playClickSound } from "@/lib/sound";

const navLinks = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "tech-stack", label: "Tech Stack" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [activeSection, setActiveSection] = useState("");
  const [themeMode, setThemeMode] = useState("system"); // 'system' | 'light' | 'dark'
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Initialize theme & sound settings and global hover sound listener
  useEffect(() => {
    const savedTheme = localStorage.getItem("portfolio_theme") || "system";
    const savedSound = localStorage.getItem("portfolio_sound");

    setThemeMode(savedTheme);
    if (savedSound !== null) {
      setSoundEnabled(savedSound === "true");
    }

    applyTheme(savedTheme);

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleSystemChange = (e) => {
      const current = localStorage.getItem("portfolio_theme") || "system";
      if (current === "system") {
        if (e.matches) {
          document.documentElement.classList.add("dark");
        } else {
          document.documentElement.classList.remove("dark");
        }
      }
    };

    mediaQuery.addEventListener("change", handleSystemChange);

    // Global interactive elements hover sound listener
    let lastTarget = null;
    const handleMouseOver = (e) => {
      const target = e.target.closest("button, a, [role='button'], .cursor-pointer, input, select, textarea, [data-interactive]");
      if (target && target !== lastTarget) {
        lastTarget = target;
        playHoverSound();
      }
    };

    const handleMouseLeave = () => {
      lastTarget = null;
    };

    document.addEventListener("mouseover", handleMouseOver, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave, { passive: true });

    return () => {
      mediaQuery.removeEventListener("change", handleSystemChange);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  // Sync active section when navigating to /#contact
  useEffect(() => {
    if (pathname === "/") {
      if (typeof window !== "undefined" && window.location.hash === "#contact") {
        setActiveSection("contact");
        const timer = setTimeout(() => {
          const el = document.getElementById("contact");
          if (el) {
            el.scrollIntoView({ behavior: "smooth" });
          }
        }, 150);
        return () => clearTimeout(timer);
      }
    } else {
      setActiveSection("");
    }
  }, [pathname]);

  const applyTheme = (mode) => {
    if (mode === "dark") {
      document.documentElement.classList.add("dark");
    } else if (mode === "light") {
      document.documentElement.classList.remove("dark");
    } else {
      // system mode
      if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    }
  };

  const handleThemeChange = (mode) => {
    setThemeMode(mode);
    localStorage.setItem("portfolio_theme", mode);
    applyTheme(mode);
    playClickSound();
  };

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    localStorage.setItem("portfolio_sound", String(next));
    if (next) {
      playClickSound();
    }
  };

  const handleNavClick = (e, id) => {
    e.preventDefault();
    if (soundEnabled) {
      playClickSound();
    }

    if (id === "projects") {
      setActiveSection("");
      if (pathname !== "/projects") {
        router.push("/projects");
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    if (id === "experience") {
      setActiveSection("");
      if (pathname !== "/experience") {
        router.push("/experience");
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    if (id === "tech-stack") {
      setActiveSection("");
      if (pathname !== "/tech-stack") {
        router.push("/tech-stack");
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    if (id === "contact") {
      setActiveSection("contact");
      if (pathname === "/") {
        const element = document.getElementById("contact");
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      } else {
        router.push("/#contact");
      }
      return;
    }

    if (pathname === "/") {
      setActiveSection(id);
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      router.push(`/#${id}`);
    }
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    setActiveSection("");
    if (soundEnabled) {
      playClickSound();
    }
    if (pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.replaceState(null, "", window.location.pathname);
    } else {
      router.push("/");
    }
  };

  return (
    <nav className="fixed z-50 bg-[#f8fafc]/95 dark:bg-[#090d16]/95 backdrop-blur-md border-gray-200 dark:border-slate-800/80 transition-all bottom-0 left-0 right-0 h-16 border-t flex flex-row items-center justify-around px-4 md:top-0 md:bottom-0 md:left-0 md:w-60 md:h-screen md:border-t-0 md:border-r md:flex-col md:justify-between md:py-6 md:px-5 md:overflow-y-auto">
      
      {/* Top Section: Name + Navigation Links */}
      <div className="hidden md:flex flex-col items-start w-full">
        {/* Top: Name */}
        <div className="flex flex-col items-start w-full px-2">
          <Link 
            href="/" 
            onClick={handleLogoClick} 
            className="group inline-flex items-center cursor-pointer select-none py-1"
          >
            <div className="text-base font-primary font-extrabold tracking-wider flex items-center gap-1.5 transition-colors">
              <span className="text-dark dark:text-white group-hover:text-gray-500 dark:group-hover:text-gray-300 transition-colors duration-200">MARC</span>
              <span className="text-primary group-hover:text-primary-light transition-colors duration-200">CARMONA</span>
            </div>
          </Link>
        </div>

        {/* Top/Middle Desktop: Clean Text Navigation Links Aligned With Name */}
        <div className="flex flex-col w-full mt-7 px-2">
          <ul className="flex flex-col space-y-3 w-full">
            {navLinks.map((link) => {
              const isSelected =
                (pathname === "/projects" && link.id === "projects") ||
                (pathname === "/experience" && link.id === "experience") ||
                (pathname === "/tech-stack" && link.id === "tech-stack") ||
                (pathname === "/" && activeSection === link.id);

              const href =
                link.id === "projects"
                  ? "/projects"
                  : link.id === "experience"
                  ? "/experience"
                  : link.id === "tech-stack"
                  ? "/tech-stack"
                  : `/#${link.id}`;

              return (
                <li key={link.id} className="w-full">
                  <a
                    href={href}
                    onClick={(e) => handleNavClick(e, link.id)}
                    className={`inline-flex items-center font-primary text-sm tracking-wide transition-all duration-200 select-none py-1 group ${
                      isSelected
                        ? "text-primary font-bold gap-2"
                        : "text-gray-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary font-medium"
                    }`}
                  >
                    {/* Left Arrow Indicator (aligned flush with name when active) */}
                    {isSelected && (
                      <span className="shrink-0 flex items-center text-primary">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="13"
                          height="13"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12h14m-7-7 7 7-7 7" />
                        </svg>
                      </span>
                    )}

                    <span>{link.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Mobile: Navigation Text Labels */}
      <ul className="flex md:hidden flex-row items-center justify-around w-full px-2">
        {navLinks.map((link) => {
          const isSelected =
            (pathname === "/projects" && link.id === "projects") ||
            (pathname === "/experience" && link.id === "experience") ||
            (pathname === "/tech-stack" && link.id === "tech-stack") ||
            (pathname === "/" && activeSection === link.id);

          const href =
            link.id === "projects"
              ? "/projects"
              : link.id === "experience"
              ? "/experience"
              : link.id === "tech-stack"
              ? "/tech-stack"
              : `/#${link.id}`;

          return (
            <li key={link.id}>
              <a
                href={href}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`flex items-center justify-center py-2 px-2 rounded-lg font-primary text-xs transition-colors ${
                  isSelected ? "text-primary font-bold" : "text-gray-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary font-medium"
                }`}
              >
                <span>{link.label}</span>
              </a>
            </li>
          );
        })}
      </ul>

      {/* Bottom: Display Settings, Sound, & Contact */}
      <div className="hidden md:flex flex-col items-start w-full pt-4 border-t border-gray-200/80 dark:border-slate-800/80 px-2 mt-auto">
        
        {/* Controls Row: Theme Pill + Sound Button */}
        <div className="flex items-center gap-2">
          {/* Theme Mode Pill */}
          <div className="inline-flex items-center p-0.5 bg-gray-100/90 dark:bg-slate-800/90 border border-gray-200/90 dark:border-slate-700/80 rounded-full">
            {/* System */}
            <button
              type="button"
              onClick={() => handleThemeChange("system")}
              className={`p-1.5 rounded-full transition-all cursor-pointer ${
                themeMode === "system"
                  ? "bg-white dark:bg-slate-700 text-dark dark:text-white shadow-xs"
                  : "text-gray-400 dark:text-slate-400 hover:text-dark dark:hover:text-white"
              }`}
              title="System theme"
              aria-label="System theme"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="3" width="20" height="14" rx="2" />
                <line x1="8" y1="21" x2="16" y2="21" />
                <line x1="12" y1="17" x2="12" y2="21" />
              </svg>
            </button>

            {/* Light */}
            <button
              type="button"
              onClick={() => handleThemeChange("light")}
              className={`p-1.5 rounded-full transition-all cursor-pointer ${
                themeMode === "light"
                  ? "bg-white dark:bg-slate-700 text-dark dark:text-white shadow-xs"
                  : "text-gray-400 dark:text-slate-400 hover:text-dark dark:hover:text-white"
              }`}
              title="Light theme"
              aria-label="Light theme"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2" />
                <path d="M12 20v2" />
                <path d="m4.93 4.93 1.41 1.41" />
                <path d="m17.66 17.66 1.41 1.41" />
                <path d="M2 12h2" />
                <path d="M20 12h2" />
                <path d="m6.34 17.66-1.41 1.41" />
                <path d="m19.07 4.93-1.41 1.41" />
              </svg>
            </button>

            {/* Dark */}
            <button
              type="button"
              onClick={() => handleThemeChange("dark")}
              className={`p-1.5 rounded-full transition-all cursor-pointer ${
                themeMode === "dark"
                  ? "bg-white dark:bg-slate-700 text-dark dark:text-white shadow-xs"
                  : "text-gray-400 dark:text-slate-400 hover:text-dark dark:hover:text-white"
              }`}
              title="Dark theme"
              aria-label="Dark theme"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            </button>
          </div>

          {/* Sound Toggle */}
          <button
            type="button"
            onClick={toggleSound}
            className="w-7 h-7 rounded-full border border-gray-200/90 dark:border-slate-700/80 bg-gray-100/90 dark:bg-slate-800/90 flex items-center justify-center text-gray-500 dark:text-slate-400 hover:text-dark dark:hover:text-white transition-all cursor-pointer shadow-xs"
            title={soundEnabled ? "Mute sound" : "Enable sound"}
            aria-label={soundEnabled ? "Mute sound" : "Enable sound"}
          >
            {soundEnabled ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <line x1="22" y1="9" x2="16" y2="15" />
                <line x1="16" y1="9" x2="22" y2="15" />
              </svg>
            )}
          </button>
        </div>

        {/* Reach me text */}
        <p className="text-[11px] font-primary text-gray-500 dark:text-slate-400 font-normal leading-relaxed mt-3">
          For work, collabs & everything else, reach me at
        </p>

        {/* Email Mailto */}
        <a 
          href="mailto:carmonamj0323@gmail.com"
          onClick={() => soundEnabled && playClickSound()}
          className="text-xs font-primary text-dark dark:text-slate-200 hover:text-primary dark:hover:text-primary transition-colors flex items-center gap-1.5 mt-1.5 font-medium group select-all"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500 dark:text-slate-400 group-hover:text-primary transition-colors shrink-0">
            <rect width="20" height="16" x="2" y="4" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>
          <span className="truncate">carmonaMJ0323@gmail.com</span>
        </a>
      </div>
      
    </nav>
  );
}
