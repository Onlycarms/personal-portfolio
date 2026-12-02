"use client";

import {
  Navbar,
  Hero,
  About,
  Projects,
  Footer,
} from '@/components/sections';
import { Preloader } from '@/components/ui';

export default function Home() {
  return (
    <>
      <Preloader />
      <Navbar />
      <div className="w-full pb-0 flex flex-col min-h-screen">
        <main className="flex-1">
          <Hero />
          <About />
          <Projects />
        </main>
        <Footer />
      </div>
    </>
  );
}
