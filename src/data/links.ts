export type Link = {
  label: string;
  url: string;
  external?: boolean;
};

export const contactLinks: Link[] = [
  {
    label: "Email",
    url: "mailto:[ADD PUBLIC CONTACT EMAIL]",
    external: true,
  },
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/elayism/",
    external: true,
  },
  {
    label: "Resume (Google Drive)",
    url: "https://drive.google.com/file/d/1DDlyfTHDfLefC8miPjum4U1hODuT0iJj/view?usp=drive_link",
    external: true,
  },
  {
    label: "Existing Portfolio",
    url: "https://elayism.github.io/MyPortfolio",
    external: true,
  },
  {
    label: "Voice Introduction",
    url: "https://voca.ro/1dH8BsV7Nx7f",
    external: true,
  },
];

export const footerLinks: Link[] = [
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/elayism/",
    external: true,
  },
  {
    label: "Resume",
    url: "https://drive.google.com/file/d/1DDlyfTHDfLefC8miPjum4U1hODuT0iJj/view?usp=drive_link",
    external: true,
  },
  {
    label: "Email",
    url: "mailto:[ADD PUBLIC CONTACT EMAIL]",
    external: true,
  },
];
