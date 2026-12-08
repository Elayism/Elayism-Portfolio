export type SkillLevel = "hands-on" | "working-knowledge" | "familiarity";

export type SkillCategory = {
  id: string;
  title: string;
  skills: Array<{ name: string; level?: SkillLevel }>;
};

export const skills: SkillCategory[] = [
  {
    id: "web-development",
    title: "Web Development",
    skills: [
      { name: "HTML", level: "hands-on" },
      { name: "CSS", level: "hands-on" },
      { name: "JavaScript", level: "hands-on" },
      { name: "TypeScript", level: "hands-on" },
      { name: "PHP", level: "hands-on" },
      { name: "Python", level: "working-knowledge" },
      { name: "SQL", level: "hands-on" },
      { name: "PostgreSQL", level: "working-knowledge" },
      { name: "Next.js", level: "hands-on" },
      { name: "Supabase", level: "working-knowledge" },
      { name: "Git", level: "hands-on" },
      { name: "GitHub", level: "hands-on" },
      { name: "Visual Studio Code", level: "hands-on" },
    ],
  },
  {
    id: "cms",
    title: "CMS and Website Platforms",
    skills: [
      { name: "WordPress", level: "hands-on" },
      { name: "Elementor", level: "hands-on" },
      { name: "Gutenberg", level: "hands-on" },
      { name: "Advanced Custom Fields (ACF)", level: "working-knowledge" },
      { name: "Custom Post Type UI (CPT UI)", level: "working-knowledge" },
      { name: "Tutor LMS", level: "working-knowledge" },
      { name: "Rank Math", level: "working-knowledge" },
      { name: "Google Search Console", level: "working-knowledge" },
      { name: "Wix", level: "hands-on" },
      { name: "Wix Studio", level: "hands-on" },
      { name: "Velo", level: "working-knowledge" },
    ],
  },
  {
    id: "it-productivity",
    title: "IT and Productivity",
    skills: [
      { name: "Microsoft 365", level: "hands-on" },
      { name: "Microsoft Word", level: "hands-on" },
      { name: "Microsoft Excel", level: "hands-on" },
      { name: "PowerPoint", level: "hands-on" },
      { name: "Outlook", level: "hands-on" },
      { name: "Microsoft Teams", level: "hands-on" },
      { name: "Windows", level: "hands-on" },
      { name: "Google Workspace", level: "hands-on" },
      { name: "Gmail", level: "hands-on" },
      { name: "Google Docs", level: "hands-on" },
      { name: "Google Sheets", level: "hands-on" },
      { name: "Google Drive", level: "hands-on" },
      { name: "Google Forms", level: "working-knowledge" },
      { name: "Google Calendar", level: "working-knowledge" },
      { name: "Google Meet", level: "working-knowledge" },
    ],
  },
  {
    id: "crm",
    title: "CRM and Business Platforms",
    skills: [
      { name: "Monday.com", level: "hands-on" },
      { name: "Monday CRM", level: "hands-on" },
      { name: "HubSpot", level: "working-knowledge" },
      { name: "GoHighLevel", level: "familiarity" },
      { name: "MailerLite", level: "working-knowledge" },
      { name: "Mailchimp", level: "working-knowledge" },
    ],
  },
  {
    id: "project-management",
    title: "Project and Task Management",
    skills: [
      { name: "Asana", level: "working-knowledge" },
      { name: "ClickUp", level: "working-knowledge" },
      { name: "Trello", level: "working-knowledge" },
      { name: "Monday.com", level: "hands-on" },
      { name: "Azure DevOps", level: "working-knowledge" },
    ],
  },
  {
    id: "communication",
    title: "Communication and Remote Collaboration",
    skills: [
      { name: "Slack", level: "hands-on" },
      { name: "Zoom", level: "hands-on" },
      { name: "WhatsApp", level: "hands-on" },
      { name: "Microsoft Teams", level: "hands-on" },
      { name: "Google Meet", level: "hands-on" },
      { name: "Discord", level: "working-knowledge" },
      { name: "AnyDesk", level: "hands-on" },
    ],
  },
  {
    id: "device-support",
    title: "Device and IT Support",
    skills: [
      { name: "JAMF", level: "working-knowledge" },
      { name: "AnyDesk", level: "hands-on" },
      { name: "Windows", level: "hands-on" },
      { name: "Microsoft 365", level: "hands-on" },
      { name: "IT ticketing systems", level: "hands-on" },
    ],
  },
  {
    id: "ai-tools",
    title: "AI Tools",
    skills: [
      { name: "ChatGPT", level: "hands-on" },
      { name: "Claude", level: "hands-on" },
      { name: "Claude Code", level: "hands-on" },
      { name: "Gemini", level: "hands-on" },
      { name: "Microsoft Copilot", level: "working-knowledge" },
      { name: "Kilo Code", level: "hands-on" },
      { name: "Cline", level: "working-knowledge" },
      { name: "Antigravity", level: "working-knowledge" },
      { name: "ChatGPT API", level: "working-knowledge" },
    ],
  },
  {
    id: "creative",
    title: "Creative Tools",
    skills: [
      { name: "Canva", level: "hands-on" },
      { name: "Adobe Photoshop", level: "working-knowledge" },
      { name: "Figma", level: "working-knowledge" },
      { name: "CapCut", level: "hands-on" },
      { name: "Adobe Premiere Pro", level: "hands-on" },
      { name: "Adobe After Effects", level: "working-knowledge" },
      { name: "OBS", level: "working-knowledge" },
      { name: "Loom", level: "working-knowledge" },
    ],
  },
  {
    id: "automation",
    title: "Automation Familiarity",
    skills: [
      { name: "Zapier", level: "familiarity" },
      { name: "Make", level: "familiarity" },
    ],
  },
];

export const levelLabels: Record<SkillLevel, string> = {
  "hands-on": "Hands-on",
  "working-knowledge": "Working knowledge",
  familiarity: "Familiarity",
};
