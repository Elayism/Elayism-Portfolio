"use client";

import Link from "next/link";
import { contactLinks } from "@/data/links";

export function Contact() {
  return (
    <section id="contact" className="py-24 border-y border-white/10">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white mb-6">
          Have a project, a role, or an idea in mind?
        </h2>
        <p className="text-lg text-white/70 leading-relaxed mb-10">
          I'm open to connecting with people and teams working on useful
          digital products, technology, operations, education, and creative
          projects. If you think my background could be relevant to what
          you're building, I'd be glad to hear from you.
        </p>

        <div className="space-y-6 text-left">
          {contactLinks.map((link) => (
            <div key={link.label} className="flex items-start gap-4 px-4">
              <div className="flex-shrink-0 w-8 h-8 rounded border border-white/10 bg-white/5 flex items-center justify-center text-accent font-mono text-xs">
                {link.label === "Email" ? "@" : link.label === "LinkedIn" ? "in" : link.label === "Resume" ? "doc" : link.label === "Existing Portfolio" ? "web" : "voice"}
              </div>
              <div>
                <a
                  href={link.url}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className={`block text-lg font-medium text-white hover:text-accent transition-colors ${
                    link.label === "Email" ? "font-mono underline underline-offset-4" : ""
                  }`}
                >
                  {link.label === "Email" ? "[ADD PUBLIC CONTACT EMAIL]" : link.label}
                </a>
                {link.label === "Email" && (
                  <p className="text-xs text-white/40 mt-1 font-mono">
                    Contact email placeholder - add your public email to make this clickable.
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
