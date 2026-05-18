import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { Navigation } from "@/components/sections/navigation";
import { Projects } from "@/components/sections/projects";
import { Services } from "@/components/sections/services";
import { Skills } from "@/components/sections/skills";
import { Strategy } from "@/components/sections/strategy";
import { Testimonials } from "@/components/sections/testimonials";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <Navigation />
      <Hero />
      <Strategy />
      <Projects />
      <Skills />
      <Services />
      <About />
      <Testimonials />
      <Contact />
    </main>
  );
}
