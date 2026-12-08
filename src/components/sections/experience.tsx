"use client";

import { experience } from "@/data/experience";

export function Experience() {
  return (
    <section id="experience" className="py-24 border-y border-white/10 bg-black/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white mb-4">
            Experience
          </h2>
          <p className="text-lg text-white/70 leading-relaxed">
            A timeline of roles, listed with approximate dates as confirmed.
            Exact months and years are noted where not yet specified.
          </p>
        </div>

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-[30px] top-0 bottom-0 w-px bg-white/10"></div>

          {experience.map((entry, i) => (
            <div key={entry.id} className="relative mb-16 pl-10">
              <div className="absolute left-[26px] top-2 w-2 h-2 rounded-full bg-accent ring-8 ring-black/90"></div>

              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                <div className="flex-shrink-0 w-24 sm:w-auto text-xs font-mono text-white/40">
                  {entry.date}
                </div>
                <div className="flex-1">
                  <div className="flex items-baseline gap-2 mb-1">
                    <h3 className="text-lg font-semibold text-white">
                      {entry.role}
                    </h3>
                    {entry.organization && (
                      <span className="text-accent text-sm font-medium">
                        {entry.organization}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-white/70 leading-relaxed mb-4">
                    {entry.summary}
                  </p>
                  <ul className="list-disc list-inside text-sm text-white/60 space-y-1">
                    {entry.highlights.map((h, j) => (
                      <li key={j}>{h}</li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {entry.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-full border border-white/10 px-2.5 py-0.5 text-[10px] font-mono text-white/50 bg-white/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  {entry.note && (
                    <p className="mt-3 text-[11px] text-white/40 italic">
                      {entry.note}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-12 text-center text-xs text-white/40 font-mono">
          Dates not specified are shown as approximate. Confirm exact months
          and years before publishing a formal detailed CV timeline.
        </p>
      </div>
    </section>
  );
}
