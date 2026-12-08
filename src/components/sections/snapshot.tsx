"use client";

import { Badge } from "@/components/ui/badge";

export function Snapshot() {
  const cards = [
    {
      title: "Web & Software",
      body:
        "Building websites, web applications, and database-backed systems through freelance and project work.",
      icon: "code",
    },
    {
      title: "Digital Operations",
      body:
        "Managing websites, digital tools, documentation, program workflows, and day-to-day coordination.",
      icon: "layout",
    },
    {
      title: "People & Support",
      body:
        "Helping customers and users through technical issues, questions, follow-ups, and clear communication.",
      icon: "users",
    },
    {
      title: "Research & AI",
      body:
        "Using research methods and AI-assisted tools for development, analysis, review, and productivity.",
      icon: "sparkles",
    },
    {
      title: "Teaching & Accessibility",
      body:
        "Teaching video editing and block-based programming, including technology education for Deaf learners using Filipino Sign Language.",
      icon: "graduation-cap",
    },
    {
      title: "Creative Work",
      body:
        "Video editing, visual content, website presentation, and digital storytelling.",
      icon: "film",
    },
  ];

  const facts = [
    "Based in the Philippines",
    "Remote-work experience",
    "International team and customer communication",
    "English: professional fluent / C2 as self-reported",
    "Personal handle: @elayism",
  ];

  return (
    <section className="py-24 border-y border-white/10 bg-black/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-semibold tracking-tight text-white mb-4">
            A multidisciplinary background, grounded in practical work.
          </h2>
          <p className="text-lg text-white/70 leading-relaxed">
            I have worked across freelance development, nonprofit and
            accessibility-focused technology programs, customer support, AI
            training data quality review, and technical instruction.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {cards.map((card, i) => (
            <div
              key={i}
              className="rounded-xl border border-white/10 bg-white/5 p-8 hover:bg-white/10 transition-colors"
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="text-accent">{card.icon}</span>
                <span className="text-sm font-semibold text-white uppercase tracking-wider">
                  {card.title}
                </span>
              </div>
              <p className="text-white/70 leading-relaxed text-sm">{card.body}</p>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-white/10 bg-white/5 p-8">
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
            Optional facts
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-white/60">
            {facts.map((fact, i) => (
              <li key={i} className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-accent"></span>
                {fact}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
