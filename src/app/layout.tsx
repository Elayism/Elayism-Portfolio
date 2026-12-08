import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://elayism-portfolio.vercel.app"),
  title: {
    template: "%s | Elijah Sam De Guzman",
    default: "Elijah Sam De Guzman | Web Development, Digital Operations & Technical Support",
  },
  description:
    "Elijah Sam De Guzman is a Philippines-based technology and digital operations professional with experience in web development, website administration, IT support, customer service, CRM, AI-assisted workflows, and technical education.",
  keywords: [
    "Elijah Sam De Guzman",
    "Elijah",
    "elayism",
    "Web Developer Philippines",
    "Full-Stack Developer",
    "WordPress Website Administrator",
    "Wix Website Administrator",
    "Technical Support",
    "IT Support",
    "Digital Operations",
    "Customer Support",
    "CRM",
    "AI-assisted development",
    "Accessibility technology",
    "Video Editing Instructor",
  ],
  authors: [{ name: "Elijah Sam De Guzman", url: "https://elayism.github.io/MyPortfolio" }],
  creator: "Elijah Sam De Guzman",
  publisher: "Elijah Sam De Guzman",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_PH",
    url: "https://elayism-portfolio.vercel.app",
    siteName: "Elijah Sam De Guzman",
    title: "Elijah Sam De Guzman | Web Development, Digital Operations & Technical Support",
    description:
      "Elijah Sam De Guzman is a Philippines-based technology and digital operations professional with experience in web development, website administration, IT support, customer service, CRM, AI-assisted workflows, and technical education.",
    images: [
      {
        url: "/public/images/og/elayism-social-preview.svg",
        width: 1200,
        height: 630,
        alt: "Elijah Sam De Guzman - Technology · Digital Operations · Creative Problem-Solving",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@elayism",
    title: "Elijah Sam De Guzman | Web Development, Digital Operations & Technical Support",
    description:
      "Elijah Sam De Guzman is a Philippines-based technology and digital operations professional.",
    images: ["/public/images/og/elayism-social-preview.webp"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
