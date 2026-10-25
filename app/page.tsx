import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Header } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { Works } from "@/components/sections/works";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <About />
      <Works />
      <Services />
      <Contact />
    </main>
  );
}
