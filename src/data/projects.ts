export type ProjectStatus = "public" | "case-study" | "personal-experiment";

export type Project = {
  id: string;
  title: string;
  category: string[];
  role?: string;
  period?: string;
  summary: string;
  details: string[];
  technologies: string[];
  image?: string;
  gallery?: string[];
  externalUrl?: string;
  externalLabel?: string;
  status: ProjectStatus;
  disclaimer?: string;
};

export const projects: Project[] = [
  {
    id: "freelance-apps",
    title: "Freelance Web Applications & Business Systems",
    category: ["Web Development", "Full-Stack"],
    role: "Freelance Full-Stack Developer",
    period: "Approx. 2021-2024",
    summary:
      "A collection of freelance development work involving business websites, web applications, and database-backed systems.",
    details: [
      "Developed business websites.",
      "Built web applications and database-backed functionality.",
      "Worked on point-of-sale and inventory-related systems.",
      "Used PHP and SQL in application development.",
      "Worked through client requirements and technical implementation.",
      "Troubleshot and refined project functionality.",
    ],
    technologies: ["PHP", "SQL", "HTML", "CSS", "JavaScript", "PostgreSQL", "Git", "GitHub"],
    image: "/public/images/projects/freelance-apps/cover.webp",
    gallery: [
      "/public/images/projects/freelance-apps/screen-01.webp",
      "/public/images/projects/freelance-apps/screen-02.webp",
      "/public/images/projects/freelance-apps/database-view.webp",
    ],
    status: "case-study",
    disclaimer: "Public project link not supplied. Use only screenshots from work I am allowed to show. Remove client names, customer data, passwords, API keys, and confidential business information.",
  },
  {
    id: "accessifiers",
    title: "Accessifiers Digital Platforms",
    category: ["Website Administration", "Accessibility", "Digital Operations"],
    role: "Program Manager / Technology Specialist",
    period: "Approximately two years",
    summary:
      "Supported digital platforms and technology operations for an organization focused on accessibility and learning. My work combined website administration, program operations, technical support, documentation, and coordination.",
    details: [
      "Maintained and administered websites using WordPress and Wix.",
      "Worked with Elementor and Gutenberg.",
      "Supported digital learning and accessibility-related platforms.",
      "Assisted with Microsoft 365 and technology operations.",
      "Supported onboarding and offboarding processes.",
      "Worked with JAMF, AnyDesk, and IT ticket workflows.",
      "Helped maintain documentation and support communication across teams.",
      "Contributed to program coordination and operational follow-through.",
    ],
    technologies: ["WordPress", "Wix", "Elementor", "Gutenberg", "Microsoft 365", "JAMF", "AnyDesk"],
    image: "/public/images/projects/accessifiers/cover.webp",
    gallery: [
      "/public/images/projects/accessifiers/homepage.webp",
      "/public/images/projects/accessifiers/website-admin.webp",
      "/public/images/projects/accessifiers/programs.webp",
    ],
    externalUrl: "https://accessifiers.org/",
    externalLabel: "Visit accessifiers.org",
    status: "public",
  },
  {
    id: "deaf-access-learning",
    title: "Deaf Access Learning",
    category: ["Accessibility", "Learning Platform", "Website Administration"],
    summary:
      "A digital learning platform associated with Deaf access and learning. My broader Accessifiers work included supporting websites and digital platforms in accessibility-focused programs.",
    details: [
      "Website and platform administration within my Accessifiers responsibilities.",
    ],
    technologies: ["WordPress", "Wix", "Website Administration"],
    image: "/public/images/projects/deaf-access-learning/cover.webp",
    gallery: [
      "/public/images/projects/deaf-access-learning/homepage.webp",
      "/public/images/projects/deaf-access-learning/learning-page.webp",
      "/public/images/projects/deaf-access-learning/mobile-view.webp",
    ],
    externalUrl: "https://deaf.axlearning.org/",
    externalLabel: "Visit deaf.axlearning.org",
    status: "public",
    disclaimer: "Do not claim sole ownership, original design, or development of the entire platform unless verified.",
  },
  {
    id: "blind-access-learning",
    title: "Blind Access Learning",
    category: ["Accessibility", "Learning Platform", "Website Administration"],
    summary:
      "A learning platform related to blind accessibility and digital learning. Included as part of the broader accessibility-focused website ecosystem.",
    details: [
      "Listed among relevant Accessifiers-related website projects.",
    ],
    technologies: ["Website Administration"],
    image: "/public/images/projects/blind-access-learning/cover.webp",
    gallery: [
      "/public/images/projects/blind-access-learning/homepage.webp",
      "/public/images/projects/blind-access-learning/learning-page.webp",
    ],
    externalUrl: "https://blind.axlearning.org/",
    externalLabel: "Visit blind.axlearning.org",
    status: "public",
    disclaimer: "Do not add specific technical contributions beyond what can be confirmed from the actual site and my work history. Do not claim accessibility compliance certification or a formal audit unless verified.",
  },
  {
    id: "tech-for-fun",
    title: "Tech for Fun",
    category: ["Education", "Accessibility", "Programming"],
    role: "Technical Instructor / Program Contributor",
    period: "Full school year (exact dates not confirmed)",
    summary:
      "A technology education initiative where I taught block-based programming to Deaf students using Filipino Sign Language. Students explored programming concepts and created their own games.",
    details: [
      "Taught programming concepts through block-based tools.",
      "Used Filipino Sign Language to communicate technical concepts.",
      "Supported learners through practical exercises.",
      "Helped students explore and build their own games.",
      "Adapted instruction to the learners' communication needs.",
    ],
    technologies: ["Block-based programming", "Filipino Sign Language", "Technical instruction"],
    image: "/public/images/projects/tech-for-fun/cover.webp",
    gallery: [
      "/public/images/projects/tech-for-fun/classroom.webp",
      "/public/images/projects/tech-for-fun/block-code.webp",
      "/public/images/projects/tech-for-fun/student-project.webp",
    ],
    status: "public",
    disclaimer: "Only use identifiable student images with documented permission. If permission is unavailable, use close-ups of learning materials, block-code screens, hands-on activity details, or anonymized student-created game screenshots.",
  },
  {
    id: "skill-ni-juan",
    title: "Skill ni Juan - Video Editing Instruction",
    category: ["Education", "Video Editing"],
    role: "Video Editing Instructor",
    period: "2024",
    summary:
      "Worked as a video editing instructor, teaching learners how to use editing tools and supporting them as they developed practical editing skills.",
    details: [
      "Video editing instruction using CapCut, Adobe Premiere Pro, and Adobe After Effects.",
      "Technical demonstrations and learner support.",
      "Helped learners develop practical editing skills.",
    ],
    technologies: ["CapCut", "Adobe Premiere Pro", "Adobe After Effects"],
    image: "/public/images/projects/skill-ni-juan/cover.webp",
    gallery: [
      "/public/images/projects/skill-ni-juan/editing-timeline.webp",
      "/public/images/projects/skill-ni-juan/lesson-material.webp",
      "/public/images/projects/skill-ni-juan/class-or-training.webp",
    ],
    status: "public",
  },
  {
    id: "ai-data-review",
    title: "AI Training Data Quality Review",
    category: ["AI", "Research", "Quality Assurance"],
    role: "AI Training Data Associate",
    period: "Dates not confirmed",
    summary:
      "Worked with legal materials in an AI training data context, reviewing content for accuracy and consistency while following structured guidelines.",
    details: [
      "Reviewing legal materials for AI training data.",
      "Following task-specific guidelines.",
      "Checking content for accuracy and consistency.",
      "Performing structured review and quality checks.",
    ],
    technologies: ["Quality Assurance", "Structured Review", "Research"],
    image: "/public/images/projects/ai-data-review/cover.webp",
    gallery: [
      "/public/images/projects/ai-data-review/review-workflow.webp",
      "/public/images/projects/ai-data-review/quality-check.webp",
    ],
    status: "case-study",
    disclaimer: "This was AI training data work involving legal materials. It does not mean I am a lawyer, paralegal, or legal advisor. Never display confidential legal documents or proprietary work.",
  },
  {
    id: "ai-builds",
    title: "Personal Development & AI-Assisted Builds",
    category: ["Personal Projects", "AI-Assisted Development"],
    summary:
      "I actively explore modern development workflows using AI coding assistants and contemporary web technologies. These experiments help me learn, prototype, debug, and build practical applications.",
    details: [
      "Explore Next.js, TypeScript, Supabase, PostgreSQL, and GitHub workflows.",
      "Use AI coding assistants to learn, prototype, debug, and build.",
      "Add only projects that exist and can be shown.",
    ],
    technologies: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "GitHub", "VS Code"],
    image: "/public/images/projects/ai-builds/cover.webp",
    gallery: [
      "/public/images/projects/ai-builds/app-screen.webp",
      "/public/images/projects/ai-builds/code-view.webp",
    ],
    status: "personal-experiment",
    disclaimer: "Do not invent project features or claim that a prototype is a production product.",
  },
];
