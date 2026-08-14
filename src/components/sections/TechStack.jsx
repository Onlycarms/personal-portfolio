"use client";

import Image from "next/image";
import { motion } from "framer-motion";

// WebP Illustrated Logos from user folder
const techStack = [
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
  // Duplicate array 3 times for completely seamless infinite loop without gaps
  const marqueeItems = [...techStack, ...techStack, ...techStack];

  return (
    <section id="tech-stack" className="w-full py-8 md:py-14 bg-transparent overflow-hidden">
      {/* Carousel Track with Left and Right Fade Masks */}
      <div className="relative w-full overflow-hidden py-2">
        
        {/* Left Fade Mask */}
        <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-48 bg-gradient-to-r from-[#f8fafc] via-[#f8fafc]/80 to-transparent dark:from-[#090d16] dark:via-[#090d16]/80 z-20 pointer-events-none" />

        {/* Right Fade Mask */}
        <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-48 bg-gradient-to-l from-[#f8fafc] via-[#f8fafc]/80 to-transparent dark:from-[#090d16] dark:via-[#090d16]/80 z-20 pointer-events-none" />

        {/* Infinite Scrolling Track */}
        <motion.div
          className="flex items-center gap-4 sm:gap-6 md:gap-7 w-max py-2 pointer-events-none select-none"
          data-no-sound="true"
          animate={{ x: ["0%", "-33.333%"] }}
          transition={{
            duration: 28,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {marqueeItems.map((item, index) => (
            <div
              key={`${item.name}-${index}`}
              className="bg-white rounded-sm px-4 py-2 sm:px-5 sm:py-2.5 h-[50px] sm:h-[54px] min-w-[76px] sm:min-w-[88px] shadow-sm border border-gray-100/90 flex items-center justify-center shrink-0 select-none"
              title={item.name}
            >
              <Image
                src={item.image}
                alt={item.name}
                width={120}
                height={50}
                className="h-full w-auto max-h-[34px] sm:max-h-[40px] object-contain shrink-0"
              />
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
