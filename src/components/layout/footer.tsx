"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { footerLinks } from "@/data/links";

export function Footer() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer
      className="border-t border-white/10 bg-black pt-12 pb-8"
      role="contentinfo"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
          <div className="flex items-center gap-2">
            <span className="text-accent font-mono text-sm">elayism.log</span>
            <span className="text-xs text-white/40">continuously updating</span>
          </div>
          <div className="flex items-center gap-6 text-xs text-white/40 font-mono">
            {footerLinks.map((link) => (
              <Link
                key={link.label}
                href={link.url}
                className="hover:text-white transition-colors"
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <p className="text-xs text-white/30 text-center font-mono">
          {year ? `&copy; ${year}` : "&copy; 2026"} Elijah Sam De Guzman. Built
          with curiosity and care.
        </p>
      </div>
    </footer>
  );
}
