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

const techStack = [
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

export default function TechStack() {
  // Duplicate array 3 times for completely seamless infinite loop without gaps
  const marqueeItems = [...techStack, ...techStack, ...techStack];

  return (
    <section id="tech-stack" className="w-full py-8 md:py-12 bg-transparent overflow-hidden">
      {/* Carousel Track with Left and Right Fade Masks */}
      <div className="relative w-full overflow-hidden py-4">
        
        {/* Left Fade Mask */}
        <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-44 bg-gradient-to-r from-[#f8fafc] via-[#f8fafc]/80 to-transparent z-10 pointer-events-none" />

        {/* Right Fade Mask */}
        <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-44 bg-gradient-to-l from-[#f8fafc] via-[#f8fafc]/80 to-transparent z-10 pointer-events-none" />

        {/* Infinite Scrolling Track */}
        <motion.div
          className="flex items-center gap-5 sm:gap-7 md:gap-8 w-max py-3"
          animate={{ x: ["0%", "-33.333%"] }}
          transition={{
            duration: 25,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {marqueeItems.map((item, index) => (
            <div
              key={`${item.name}-${index}`}
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/65 backdrop-blur-2xl border border-white/90 shadow-[inset_0_1.5px_2.5px_rgba(255,255,255,0.95),inset_0_-1px_2px_rgba(0,0,0,0.06),0_10px_24px_-4px_rgba(0,0,0,0.08)] flex items-center justify-center shrink-0 select-none"
              title={item.name}
            >
              {item.isCustomSvg ? (
                <Image
                  src={item.svgPath}
                  alt={item.name}
                  width={26}
                  height={26}
                  className="object-contain"
                />
              ) : (
                <item.icon size={26} style={{ color: item.color }} />
              )}
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
