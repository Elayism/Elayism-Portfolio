"use client";

import { PlaceholderImage } from "@/components/ui/placeholder-image";

export function Personal() {
  return (
    <section id="personal" className="py-24 border-y border-white/10 bg-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white mb-4">
            Outside the tabs and task boards
          </h2>
          <p className="text-lg text-white/70 leading-relaxed">
            I like learning things beyond my usual work. Books, language
            learning, fitness, outdoor activities, games, and small projects
            that keep curiosity alive.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <InterestCard
            title="Reading"
            image="/public/images/personal/reading.webp"
            label="Reading shelf placeholder"
            body="I recently developed a stronger interest in reading, especially self-improvement and classic literature."
          />
          <InterestCard
            title="Language learning"
            image="/public/images/personal/spanish.webp"
            label="Spanish learning placeholder"
            body="I've been learning Spanish and enjoy building vocabulary, practicing, and measuring progress."
          />
          <InterestCard
            title="Fitness & outdoors"
            image="/public/images/personal/running.webp"
            label="Fitness and outdoors placeholder"
            body="Running, calisthenics, hiking, trekking, and exploring different sports."
          />
          <InterestCard
            title="Creative curiosity"
            image="/public/images/personal/creative-workspace.webp"
            label="Creative workspace placeholder"
            body="Experimenting with creative tools, editing video, exploring design, and building small digital things."
          />
          <InterestCard
            title="Games & puzzles"
            image="/public/images/personal/games-and-puzzles.webp"
            label="Games and puzzles placeholder"
            body="Games and problem-solving activities, represented as a small visual card."
          />
        </div>

        <hr className="section-divider mt-16" />
      </div>
    </section>
  );
}

function InterestCard({
  title,
  image,
  label,
  body,
}: {
  title: string;
  image: string;
  label: string;
  body: string;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-8 flex flex-col group hover:bg-white/10 transition-colors">
      <div className="relative h-40 mb-5 overflow-hidden rounded-lg border border-white/10 bg-white/5">
        <PlaceholderImage
          src={image}
          alt={label}
          label={label}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          fallbackLabel={label}
        />
      </div>
      <h3 className="text-lg font-semibold text-white mb-3">
        {title}
      </h3>
      <p className="text-sm text-white/70 leading-relaxed">
        {body}
      </p>
    </div>
  );
}
