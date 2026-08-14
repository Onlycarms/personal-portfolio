"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { 
  SiGithub, 
  SiNextdotjs, 
  SiReact, 
  SiTailwindcss, 
  SiJavascript, 
  SiTypescript, 
  SiPhp, 
  SiHtml5, 
  SiFlutter, 
  SiFigma, 
  SiVercel, 
  SiHostinger 
} from "react-icons/si";
import { FaJava, FaCss3Alt } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";

// Row 1: Vector Icons Tech Stack
const techStackRow1 = [
  { name: "Github", icon: SiGithub, color: "#181717" },
  { name: "Next.js", icon: SiNextdotjs, color: "#000000" },
  { name: "React.js", icon: SiReact, color: "#61DAFB" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "PHP", icon: SiPhp, color: "#777BB4" },
  { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
  { name: "CSS3", icon: FaCss3Alt, color: "#1572B6" },
  { name: "Flutter", icon: SiFlutter, color: "#02569B" },
  { name: "Java", icon: FaJava, color: "#007396" },
  { name: "Antigravity", isCustomSvg: true, svgPath: "/antigravity-logo.svg" },
  { name: "VS Code", icon: VscVscode, color: "#007ACC" },
  { name: "FlutterFlow", isCustomSvg: true, svgPath: "/flutterflow-logo.svg" },
  { name: "Figma", icon: SiFigma, color: "#F24E1E" },
  { name: "Vercel", icon: SiVercel, color: "#000000" },
  { name: "Hostinger", icon: SiHostinger, color: "#673DE6" }
];

// Row 2: WebP Illustrated Logos from user folder
const techStackRow2 = [
  { name: "React", image: "/tech-stack logo/React.webp" },
  { name: "Next.js", image: "/tech-stack logo/Next.js.webp" },
  { name: "Tailwind CSS", image: "/tech-stack logo/Tailwind.webp" },
  { name: "JavaScript", image: "/tech-stack logo/JavaScript.webp" },
  { name: "TypeScript", image: "/tech-stack logo/Typesript.webp" },
  { name: "HTML", image: "/tech-stack logo/HTML.webp" },
  { name: "CSS", image: "/tech-stack logo/CSS.webp" },
  { name: "Flutter", image: "/tech-stack logo/Flutter.webp" },
  { name: "FlutterFlow", image: "/tech-stack logo/Flutterflow.webp" },
  { name: "PHP", image: "/tech-stack logo/PHP.webp" },
  { name: "Java", image: "/tech-stack logo/Java.webp" },
  { name: "Figma", image: "/tech-stack logo/Figma.webp" },
  { name: "VS Code", image: "/tech-stack logo/VS code.webp" },
  { name: "GitHub", image: "/tech-stack logo/Github.webp" },
  { name: "Vercel", image: "/tech-stack logo/Vercel.webp" },
  { name: "Hostinger", image: "/tech-stack logo/Hostinger.webp" },
  { name: "Antigravity", image: "/tech-stack logo/Antigravity.webp" }
];

export default function TechStack() {
  // Duplicate arrays 3 times for seamless infinite loops
  const marqueeItemsRow1 = [...techStackRow1, ...techStackRow1, ...techStackRow1];
  const marqueeItemsRow2 = [...techStackRow2, ...techStackRow2, ...techStackRow2];

  return (
    <section id="tech-stack" className="w-full py-8 md:py-14 bg-transparent overflow-hidden">
      {/* Carousel Track with Left and Right Fade Masks */}
      <div className="relative w-full overflow-hidden py-2 space-y-4 sm:space-y-5">
        
        {/* Left Fade Mask */}
        <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-48 bg-gradient-to-r from-[#f8fafc] via-[#f8fafc]/80 to-transparent dark:from-[#090d16] dark:via-[#090d16]/80 z-20 pointer-events-none" />

        {/* Right Fade Mask */}
        <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-48 bg-gradient-to-l from-[#f8fafc] via-[#f8fafc]/80 to-transparent dark:from-[#090d16] dark:via-[#090d16]/80 z-20 pointer-events-none" />

        {/* Row 1: Left to Right Marquee */}
        <motion.div
          className="flex items-center gap-4 sm:gap-6 md:gap-7 w-max py-2 pointer-events-none select-none"
          data-no-sound="true"
          animate={{ x: ["0%", "-33.333%"] }}
          transition={{
            duration: 26,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {marqueeItemsRow1.map((item, index) => {
            const isDarkIcon = item.color === "#000000" || item.color === "#181717";
            return (
              <div
                key={`row1-${item.name}-${index}`}
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/65 dark:bg-slate-800/80 backdrop-blur-2xl border border-white/90 dark:border-slate-700/80 shadow-[inset_0_1.5px_2.5px_rgba(255,255,255,0.95),inset_0_-1px_2px_rgba(0,0,0,0.06),0_10px_24px_-4px_rgba(0,0,0,0.08)] dark:shadow-[0_10px_24px_-4px_rgba(0,0,0,0.4)] flex items-center justify-center shrink-0 select-none"
                title={item.name}
              >
                {item.isCustomSvg ? (
                  <Image
                    src={item.svgPath}
                    alt={item.name}
                    width={26}
                    height={26}
                    className="object-contain dark:brightness-125"
                  />
                ) : (
                  <span className={isDarkIcon ? "text-black dark:text-white" : ""}>
                    <item.icon size={26} style={isDarkIcon ? undefined : { color: item.color }} />
                  </span>
                )}
              </div>
            );
          })}
        </motion.div>

        {/* Row 2: Right to Left Reverse Marquee (Using user's tech-stack logo folder without containers, max 50px height) */}
        <motion.div
          className="flex items-center gap-8 sm:gap-12 md:gap-16 w-max py-3 pointer-events-none select-none"
          data-no-sound="true"
          animate={{ x: ["-33.333%", "0%"] }}
          transition={{
            duration: 30,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {marqueeItemsRow2.map((item, index) => (
            <div
              key={`row2-${item.name}-${index}`}
              className="flex items-center justify-center shrink-0"
              title={item.name}
            >
              <Image
                src={item.image}
                alt={item.name}
                width={140}
                height={50}
                className="h-[40px] sm:h-[50px] w-auto max-h-[50px] object-contain shrink-0"
              />
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
