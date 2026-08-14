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
      <div className="w-full pl-0 md:pl-60 pb-16 md:pb-0 transition-all duration-300 flex flex-col min-h-screen">
        <main className="flex-1">
          <Hero />
          <About />
          <Projects />
          <TechStack />
          {/* <Experience /> */}
        </main>
        <Footer />
      </div>
    </>
  );
}
