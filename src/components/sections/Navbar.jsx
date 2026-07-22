"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const navLinks = [
  { 
    id: "about", 
    label: "About",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
    )
  },
  { 
    id: "projects", 
    label: "Projects",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
    )
  },
  { 
    id: "contact", 
    label: "Contact",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
    )
  },
];

export default function Navbar() {
  const handleNavClick = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      window.history.replaceState(null, "", window.location.pathname);
    } else {
      window.location.href = `/#${id}`;
    }
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    if (window.location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.replaceState(null, "", window.location.pathname);
    } else {
      window.location.href = "/";
    }
  };

  return (
    <nav className="fixed z-50 bg-[#f8fafc] border-gray-200 transition-all bottom-0 left-0 right-0 h-16 border-t flex flex-row items-center justify-around md:top-0 md:bottom-0 md:left-0 md:w-20 md:h-screen md:border-t-0 md:border-r md:flex-col md:justify-between md:py-10">
      
      {/* Top: Logo (hidden on mobile, visible on desktop) */}
      <div className="hidden md:flex flex-col items-center">
        <Link 
          href="/" 
          onClick={handleLogoClick} 
          className="group flex flex-col items-center justify-center cursor-pointer"
        >
          <div className="[writing-mode:vertical-rl] rotate-180 text-sm font-primary font-extrabold tracking-[0.1em] text-dark flex items-center">
            <span>MARC</span>
            <span className="text-primary group-hover:text-primary-light transition-colors">CARMONA</span>
          </div>
        </Link>
      </div>

      {/* Middle: Navigation Icons */}
      <ul className="flex flex-row md:flex-col items-center justify-center space-x-12 md:space-x-0 md:space-y-12 w-full md:w-auto px-4 md:px-0">
        {navLinks.map((link) => (
          <li key={link.id}>
            <a
              href={`#${link.id}`}
              onClick={(e) => handleNavClick(e, link.id)}
              className="flex flex-col items-center text-dark hover:text-primary transition-colors group relative"
              title={link.label}
            >
              <div className="group-hover:-translate-y-1 md:group-hover:translate-y-0 md:group-hover:translate-x-1 transition-transform duration-300">
                {link.icon}
              </div>
            </a>
          </li>
        ))}
      </ul>

      {/* Bottom: Est. Text (hidden on mobile, visible on desktop) */}
      <div className="hidden md:block">
        <div className="[writing-mode:vertical-rl] rotate-180 text-[10px] font-secondary font-bold tracking-[0.25em] text-gray-500 uppercase">
          Est. 2026
        </div>
      </div>
      
    </nav>
  );
}
