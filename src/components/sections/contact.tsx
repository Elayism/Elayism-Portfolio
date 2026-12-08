"use client";

import { contactLinks } from "@/data/links";

export function Contact() {
  return (
    <section id="contact" className="py-24 border-y border-white/10 bg-black/40">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white mb-6">
            Have a project, a role, or an idea in mind?
          </h2>
          <p className="text-lg text-white/70 leading-relaxed">
            I&apos;m open to connecting with people and teams working on
            useful digital products, technology, operations, education, and
            creative projects. If you think my background could be relevant
            to what you&apos;re building, I&apos;d be glad to hear from you.
          </p>
        </div>

        <div className="space-y-5">
          {contactLinks.map((link) => (
            <div
              key={link.label}
              className="rounded-xl border border-white/10 bg-white/5 p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between group hover:bg-white/10 transition-colors"
            >
              <div className="flex items-center gap-4 mb-3 sm:mb-0">
                <div className="w-9 h-9 rounded border border-white/10 bg-white/10 flex items-center justify-center text-accent font-mono text-sm">
                  {link.label === "Email"
                    ? "@"
                    : link.label === "LinkedIn"
                    ? "in"
                    : link.label === "Resume"
                    ? "doc"
                    : link.label === "Existing Portfolio"
                    ? "web"
                    : "voice"}
                </div>
                <div>
                  <span className="block text-xs font-mono text-white/40 uppercase tracking-wider">
                    {link.label}
                  </span>
                  <a
                    href={link.url}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className={`block text-base font-medium text-white hover:text-accent transition-colors mt-1 ${
                      link.label === "Email"
                        ? "font-mono underline underline-offset-4"
                        : ""
                    }`}
                  >
                    {link.label === "Email"
                      ? "[ADD PUBLIC CONTACT EMAIL]"
                      : link.label}
                  </a>
                  {link.label === "Email" && (
                    <p className="text-[11px] text-white/40 mt-1.5 font-mono">
                      Contact email placeholder - add your public email to make this clickable.
                    </p>
                  )}
                </div>
              </div>
              <div className="flex items-end gap-2">
                <svg
                  className="w-5 h-5 text-white/30 group-hover:text-accent transition-colors"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 17h8m0 0V9m0 0l-8 8-4-4-6 6"
                  />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
