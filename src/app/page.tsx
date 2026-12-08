"use client";

import { Navbar } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Snapshot } from "@/components/sections/snapshot";
import { About } from "@/components/sections/about";
import { Capabilities } from "@/components/sections/capabilities";
import { Projects } from "@/components/sections/projects";
import { Experience } from "@/components/sections/experience";
import { Skills } from "@/components/sections/skills";
import { Personal } from "@/components/sections/personal";
import { Contact } from "@/components/sections/contact";
import { BackToTop } from "@/components/ui/back-to-top";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Snapshot />
        <About />
        <Capabilities />
        <Projects />
        <Experience />
        <Skills />
        <Personal />
        <Contact />
      </main>
      <BackToTop />
      <Footer />
    </div>
  );
}
