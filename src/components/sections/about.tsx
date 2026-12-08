"use client";

import { PlaceholderImage } from "@/components/ui/placeholder-image";

export function About() {
  const philosophy = [
    {
      title: "Build with purpose.",
      body:
        "I like creating things that solve an actual problem, whether that&apos;s a website, an internal tool, or a more organized workflow.",
    },
    {
      title: "Make technology understandable.",
      body:
        "Good technical work isn&apos;t only about making something function. It&apos;s also about helping people understand and use it.",
    },
    {
      title: "Stay adaptable.",
      body:
        "Different projects call for different tools and perspectives. I enjoy learning new systems and connecting ideas across disciplines.",
    },
    {
      title: "Care about the details.",
      body:
        "A small configuration issue, unclear instruction, or disorganized record can affect the whole experience. I try to pay attention to the details that keep work moving.",
    },
    {
      title: "Keep learning.",
      body:
        "I don&apos;t see a career as a fixed identity. It&apos;s a collection of skills, experiences, experiments, and lessons that keep developing.",
    },
  ];

  return (
    <section id="about" className="py-24 border-y border-white/10 bg-black/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-start">
          <div className="order-2 lg:order-1 mb-12 lg:mb-0">
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-accent to-white/20 rounded-2xl blur opacity-20 animate-pulse"></div>
              <PlaceholderImage
                src="/public/images/profile/elay-portrait-secondary.webp"
                alt="Portrait of Elijah Sam De Guzman"
                label="Secondary portrait placeholder"
                className="w-full h-[500px] object-cover rounded-2xl border border-white/10 bg-white/5"
                fallbackLabel="Secondary portrait"
              />
            </div>
          </div>

          <div className="lg:col-span-1 order-1 lg:order-2">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white mb-6">
              A little context behind the work.
            </h2>

            <p className="text-lg text-white/70 leading-relaxed mb-8">
              I&apos;m Elijah Sam De Guzman, a Philippines-based technology and
              digital operations professional with a background that doesn&apos;t
              fit into just one box.
            </p>

            <p className="text-lg text-white/70 leading-relaxed mb-8">
              I started with an interest in programming and building things
              for the web. Through freelance work, I developed websites and
              database-backed applications, including point-of-sale and
              inventory-related systems. That experience taught me to think
              through requirements, work with data, troubleshoot problems,
              and take projects from an idea toward a working solution.
            </p>

            <p className="text-lg text-white/70 leading-relaxed mb-8">
              My work later expanded into program operations and technology
              support. At Accessifiers, I worked across website
              administration, WordPress and Wix, Microsoft 365, device
              management, IT support, documentation, and accessibility-focused
              programs. It was a role that required switching between
              technical tasks, coordination, communication, and helping people
              use digital tools.
            </p>

            <p className="text-lg text-white/70 leading-relaxed mb-10">
              I&apos;ve also worked in customer support and BPO environments,
              where clear communication, patience, troubleshooting, and
              follow-through matter. In another role, I reviewed legal
              materials for AI training data, following structured guidelines
              and checking work for accuracy. I have also taught video
              editing and helped Deaf students learn block-based programming
              through Filipino Sign Language.
            </p>

            <p className="text-lg text-white/70 leading-relaxed mb-10">
              These experiences may look different on paper, but they connect
              through a common thread: I like understanding how things work,
              helping people solve problems, and making systems more useful.
            </p>

            <p className="text-lg text-white/70 leading-relaxed mb-12">
              I&apos;m interested in work where technology and people meet,
              especially roles that value adaptability, clear communication,
              practical problem-solving, and continuous learning.
            </p>
          </div>
        </div>

        <hr className="section-divider mb-16" />

        <div>
          <h3 className="text-xl font-semibold text-white mb-8">
            Personal working philosophy
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {philosophy.map((item, i) => (
              <div
                key={i}
                className="rounded-xl border border-white/10 bg-white/5 p-8 hover:bg-white/10 transition-colors"
              >
                <h4 className="text-sm font-semibold text-accent mb-3 uppercase tracking-wider">
                  {item.title}
                </h4>
                <p className="text-sm text-white/70 leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
