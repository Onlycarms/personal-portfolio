"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { playHoverSound, playClickSound } from "@/lib/sound";

const navLinks = [
  { 
    id: "about", 
    label: "About",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
    )
  },
  { 
    id: "projects", 
    label: "Projects",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
    )
  },
  { 
    id: "contact", 
    label: "Contact",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
    )
  },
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
      if (pathname !== "/projects") {
        router.push("/projects");
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    if (pathname === "/") {
      setActiveSection(id);
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        window.history.replaceState(null, "", window.location.pathname);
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

        {/* Top/Middle Desktop: Navigation Links with Labels & Selected Arrow */}
        <div className="flex flex-col w-full mt-7">
          <ul className="flex flex-col space-y-1 w-full">
            {navLinks.map((link) => {
              const isSelected = pathname === "/projects" ? link.id === "projects" : activeSection === link.id;
              return (
                <li key={link.id} className="w-full">
                  <a
                    href={link.id === "projects" ? "/projects" : `/#${link.id}`}
                    onClick={(e) => handleNavClick(e, link.id)}
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-xl font-primary text-sm transition-all duration-200 group select-none ${
                      isSelected
                        ? "text-primary font-bold bg-primary/10 dark:bg-primary/20"
                        : "text-gray-600 dark:text-slate-300 hover:text-dark dark:hover:text-white font-medium hover:bg-gray-100/50 dark:hover:bg-slate-800/50"
                    }`}
                  >
                    {/* Left Arrow Indicator (shown only when selected) */}
                    <span
                      className={`shrink-0 transition-all duration-200 flex items-center ${
                        isSelected
                          ? "opacity-100 translate-x-0 text-primary w-4"
                          : "opacity-0 -translate-x-1.5 text-transparent w-0 overflow-hidden"
                      }`}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="14"
                        height="14"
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

                    <div
                      className={`transition-colors duration-200 ${
                        isSelected
                          ? "text-primary"
                          : "text-gray-500 dark:text-slate-400 group-hover:text-dark dark:group-hover:text-white"
                      }`}
                    >
                      {link.icon}
                    </div>
                    <span className="tracking-wide">{link.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Mobile: Navigation Icons with Labels */}
      <ul className="flex md:hidden flex-row items-center justify-around w-full">
        {navLinks.map((link) => {
          const isSelected = pathname === "/projects" ? link.id === "projects" : activeSection === link.id;
          return (
            <li key={link.id}>
              <a
                href={link.id === "projects" ? "/projects" : `/#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`flex flex-col items-center justify-center py-1 px-3 rounded-lg transition-colors ${
                  isSelected ? "text-primary font-bold" : "text-gray-500 dark:text-slate-400 hover:text-dark dark:hover:text-white"
                }`}
              >
                <div className="mb-0.5">{link.icon}</div>
                <span className="text-[10px] font-medium tracking-tight">{link.label}</span>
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
        <p className="text-[11px] text-gray-500 dark:text-slate-400 font-normal leading-relaxed mt-3">
          For work, collabs & everything else, reach me at
        </p>

        {/* Email Mailto */}
        <a 
          href="mailto:carmonamarcjoseph@gmail.com"
          onClick={() => soundEnabled && playClickSound()}
          className="text-xs font-mono text-dark dark:text-slate-200 hover:text-primary dark:hover:text-primary transition-colors flex items-center gap-1.5 mt-1.5 font-medium group select-all"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500 dark:text-slate-400 group-hover:text-primary transition-colors shrink-0">
            <rect width="20" height="16" x="2" y="4" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>
          <span className="truncate">carmonamarcjoseph@gmail.com</span>
        </a>
      </div>
      
    </nav>
  );
}
