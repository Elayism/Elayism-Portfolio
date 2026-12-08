"use client";

import { capabilities } from "@/data/capabilities";
import { PlaceholderImage } from "@/components/ui/placeholder-image";
import { Badge } from "@/components/ui/badge";

export function Capabilities() {
  return (
    <section id="capabilities" className="py-24 border-y border-white/10 bg-black/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white mb-4">
            What I do
          </h2>
          <p className="text-lg text-white/70 leading-relaxed">
            I work at the intersection of technology, digital operations,
            customer experience, and creative problem-solving.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {capabilities.map((cap, i) => (
            <div
              key={cap.id}
              className="rounded-xl border border-white/10 bg-white/5 p-8 hover:bg-white/10 transition-colors group"
            >
              <div className="mb-6">
                <PlaceholderImage
                  src={cap.image}
                  alt={cap.alt || `Image for ${cap.title}`}
                  label={cap.title}
                  className="w-full h-48 object-cover group-hover:opacity-90 transition-opacity"
                  fallbackLabel={cap.title}
                />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                {cap.title}
              </h3>
              <p className="text-sm text-white/70 leading-relaxed mb-4">
                {cap.summary}
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {cap.technologies.slice(0, 6).map((tech, j) => (
                  <Badge key={j}>{tech}</Badge>
                ))}
                {cap.technologies.length > 6 && (
                  <Badge className="text-white/40 border-white/5">
                    +{cap.technologies.length - 6} more
                  </Badge>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
