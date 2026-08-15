"use client";

export default function SimpleFooter() {
  return (
    <footer className="w-full bg-[#f8fafc] dark:bg-[#090d16] border-t border-gray-200/80 dark:border-slate-800 py-8 sm:py-10 mt-16 sm:mt-20 transition-all duration-300">
      <div className="container-custom max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs sm:text-sm text-gray-500 dark:text-slate-400">
        
        {/* Left Side: LinkedIn & GitHub */}
        <div className="flex items-center space-x-5">
          <a
            href="https://www.linkedin.com/in/marc-joseph-carmona"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary dark:hover:text-primary transition-colors cursor-pointer"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/Onlycarms"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary dark:hover:text-primary transition-colors cursor-pointer"
          >
            GitHub
          </a>
        </div>

        {/* Right Side: Copyright */}
        <div className="text-center sm:text-right">
          <span>&copy; 2026 Marc Carmona. All Rights Reserved.</span>
        </div>

      </div>
    </footer>
  );
}
