"use client";

import {
  Navbar,
  Hero,
  About,
  Projects,
  TechStack,
  Experience,
  Footer,
} from '@/components/sections';
import { Preloader } from '@/components/ui';

export default function Home() {
  return (
    <>
      <Preloader />
      <Navbar />
      <div className="w-full pt-16 md:pt-0 pl-0 md:pl-56 lg:pl-60 pb-0 transition-all duration-300 flex flex-col min-h-screen">
        <main className="flex-1">
          <Hero />
          <About />
          <Projects />
          <Experience />
          <TechStack />
        </main>
        <Footer />
      </div>
    </>
  );
}
