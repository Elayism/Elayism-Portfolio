"use client";

import Link from "next/link";
import { PlaceholderImage } from "@/components/ui/placeholder-image";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[70vh] sm:min-h-[85vh] flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8 pt-20"
      aria-labelledby="hero-heading"
    >
      <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row gap-12 items-center">
        <div className="flex-1 z-10 space-y-6">
          <div className="flex items-center gap-2">
            <span className="text-accent font-mono text-xs tracking-widest">
              elayism.log / v2026.12
            </span>
            <span className="h-px w-4 bg-white/10 rounded-full"></span>
            <span className="text-white/50 text-xs uppercase tracking-widest">
              Open to meaningful remote opportunities and collaborations
            </span>
          </div>

          <h1
            id="hero-heading"
            className="text-5xl sm:text-6xl font-semibold tracking-tight text-white leading-tight"
          >
            Elijah Sam De Guzman
          </h1>

          <h2 className="text-3xl sm:text-4xl font-medium text-accent mt-2 leading-tight">
            I build, support, and improve digital experiences.
          </h2>

          <p className="text-lg sm:text-xl text-white/70 max-w-2xl mt-6 leading-relaxed">
            I'm Elijah, a technology and operations professional from the
            Philippines. My experience spans web development, website
            administration, IT and customer support, digital operations, CRM,
            research, and technical education. I enjoy figuring things out,
            making technology easier to use, and turning scattered tasks into
            organized, working systems.
          </p>

          <div className="flex flex-wrap gap-4 mt-8 text-sm">
            {profile.shortDescriptor.split("  ").map((part, i) => (
              <span
                key={i}
                className={`inline-flex items-center rounded-full border border-white/10 px-3 py-1 text-white/60 bg-white/5 font-mono ${i > 0 ? "pl-8" : "pr-8"}`}
              >
                {part}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-4 mt-10">
            <Link
              href="#work"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent text-black px-8 py-3 font-semibold hover:bg-lime-300 transition-colors"
            >
              Explore my work
            </Link>
            <Link
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 text-white px-8 py-3 font-semibold hover:bg-white/10 transition-colors"
            >
              Get in touch
            </Link>
          </div>
        </div>

        <div className="flex-1 z-10 flex justify-center">
          <div className="relative w-full max-w-md aspect-video">
            <PlaceholderImage
              src="/public/images/profile/elay-portrait-main.webp"
              alt="Portrait of Elijah Sam De Guzman"
              label="Portrait placeholder - upload your main portrait here"
              className="w-full h-full"
              fallbackLabel="Portrait image placeholder"
            />
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-0 right-0 flex justify-center">
        <a
          href="#about"
          className="flex items-center gap-2 text-white/50 hover:text-white transition-colors text-sm font-mono"
          aria-label="Scroll to about section"
        >
          <span>Scroll down</span>
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </a>
      </div>
    </section>
  );
}
