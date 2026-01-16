import {
  Navbar,
  Hero,
  About,
  Projects,
  Experience,
  Collaborators,
  Testimonials,
  Contact,
  Footer,
} from '@/components/sections';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Collaborators />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
