export type ExperienceEntry = {
  id: string;
  role: string;
  organization?: string;
  date: string;
  summary: string;
  highlights: string[];
  tags: string[];
  note?: string;
};

export const experience: ExperienceEntry[] = [
  {
    id: "freelance-developer",
    role: "Freelance Full-Stack Developer",
    date: "Approx. 2021-2024",
    summary:
      "Worked independently on freelance web and software development projects.",
    highlights: [
      "Built business websites.",
      "Developed web applications.",
      "Worked on POS and inventory-related systems.",
      "Built database-backed functionality.",
      "Used PHP and SQL.",
      "Troubleshot and refined project features.",
      "Worked through client requirements and implementation.",
    ],
    tags: ["PHP", "SQL", "Web Applications", "Full-Stack", "Databases", "Freelance"],
  },
  {
    id: "accessifiers",
    role: "Program Manager / Technology Specialist",
    organization: "Accessifiers",
    date: "Approximately two years",
    summary:
      "Supported program operations and technology systems in an accessibility-focused organization.",
    highlights: [
      "WordPress and Wix website administration.",
      "Elementor and Gutenberg.",
      "Microsoft 365 support.",
      "JAMF device management workflows.",
      "AnyDesk remote support.",
      "IT ticket handling.",
      "Onboarding and offboarding support.",
      "Documentation and team communication.",
      "Program coordination and accessibility-related technology support.",
    ],
    tags: ["WordPress", "Wix", "Microsoft 365", "JAMF", "AnyDesk", "Program Operations", "Accessibility"],
  },
  {
    id: "skill-ni-juan",
    role: "Video Editing Instructor",
    organization: "Skill ni Juan",
    date: "2024",
    summary: "Taught video editing and supported learners using creative software.",
    highlights: [
      "Video editing instruction.",
      "CapCut.",
      "Adobe Premiere Pro.",
      "Adobe After Effects.",
      "Technical demonstrations and learner support.",
    ],
    tags: ["Video Editing", "Instruction", "CapCut", "Premiere Pro", "After Effects"],
  },
  {
    id: "amicus",
    role: "AI Training Data Associate",
    organization: "Amicus",
    date: "Dates not confirmed",
    summary: "Reviewed legal materials in an AI training data context.",
    highlights: [
      "Structured content review.",
      "Accuracy and quality checks.",
      "Following review guidelines.",
      "Careful handling of legal materials for AI training.",
    ],
    tags: ["AI Training Data", "Quality Assurance", "Research", "Accuracy"],
    note: "This work involved legal materials for AI training data. It does not mean I am a lawyer, paralegal, or legal advisor.",
  },
  {
    id: "customer-support-bpo",
    role: "Customer Support / BPO",
    date: "Dates and employer details not fully specified",
    summary:
      "Worked in customer support environments involving customer communication, troubleshooting, phone support, and service-related workflows.",
    highlights: [
      "Phone-based customer support.",
      "Handling customer inquiries.",
      "Troubleshooting and explaining solutions.",
      "Follow-ups and escalation.",
      "Professional communication.",
    ],
    tags: ["Customer Support", "BPO", "Phone Support", "Troubleshooting"],
    note: "Exact dates and employer names are not specified.",
  },
  {
    id: "international-outreach",
    role: "International Business Outreach / Cold Calling",
    organization: "Netherlands-based organization",
    date: "Dates not confirmed",
    summary:
      "Supported business outreach and prospecting through outbound communication.",
    highlights: [
      "Cold calling.",
      "Prospecting and lead generation.",
      "Business outreach.",
      "Follow-up.",
      "CRM updates.",
      "International communication.",
    ],
    tags: ["Cold Calling", "Lead Generation", "CRM", "International Communication"],
    note: "No invented employer name or date.",
  },
];
