"use client";

import { skills, levelLabels } from "@/data/skills";
import type { SkillLevel } from "@/data/skills";

export function Skills() {
  return (
    <section id="skills" className="py-24 border-y border-white/10 bg-black/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white mb-4">
            Tools & technologies
          </h2>
          <p className="text-lg text-white/70 leading-relaxed">
            Organized by category. No arbitrary proficiency percentages.
          </p>
        </div>

        <div className="space-y-10">
          {skills.map((category) => (
            <div
              key={category.id}
              className="rounded-xl border border-white/10 bg-white/5 p-8"
            >
              <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                <span className="text-accent">#</span>
                {category.title}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {category.skills.map((skill) => {
                  const level = skill.level ?? "hands-on";
                  return (
                    <div
                      key={skill.name}
                      className="flex items-center gap-2 rounded border border-white/10 bg-white/10 px-3.5 py-2 text-xs font-mono text-white/70 group hover:bg-white/20 transition-colors"
                    >
                      <span>{skill.name}</span>
                      {level !== "hands-on" && (
                        <span className="ml-auto text-[10px] text-white/40">
                          {levelLabels[level as SkillLevel]}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <hr className="section-divider mt-16" />

        <p className="mt-8 text-center text-xs text-white/40 font-mono">
          GoHighLevel is listed as familiarity / working knowledge. Zapier and
          Make are basic / familiar experience. No unverified platforms are
          included.
        </p>
      </div>
    </section>
  );
}
