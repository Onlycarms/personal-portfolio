import { AboutSection } from "@/features/about";
import { ContactFooter } from "@/features/contact";
import { HeroSection } from "@/features/hero";
import { FeaturedProjectsSection } from "@/features/projects";
import { Preloader } from "@/shared/components/feedback";

export default function HomePage() {
  return (
    <>
      <Preloader />
      <div className="w-full pb-0 flex flex-col min-h-screen">
        <main className="flex-1">
          <HeroSection />
          <AboutSection />
          <FeaturedProjectsSection />
        </main>
        <ContactFooter />
      </div>
    </>
  );
}
