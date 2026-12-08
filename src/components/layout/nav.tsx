"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu } from "lucide-react";
import { NavLink } from "../ui/nav-link";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-md"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link
            href="#home"
            className="flex items-center gap-2 text-xl font-bold text-white tracking-tighter"
            aria-label="Elijah Sam De Guzman homepage"
          >
            <span className="text-accent">elayism.</span>
            <span>Elijah</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <NavLink key={link.href} href={link.href}>
                {link.label}
              </NavLink>
            ))}
            <a
              href="mailto:[ADD PUBLIC CONTACT EMAIL]"
              className="text-xs font-mono text-white/60 hover:text-accent transition-colors border border-white/10 px-3 py-1.5 rounded"
              rel="noopener noreferrer"
              target="_blank"
            >
              Contact
            </a>
          </div>

          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={() => setIsOpen(true)}
              className="text-white p-2 rounded hover:bg-white/10"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden border-b border-white/10 bg-black/90 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 py-6 space-y-4">
            {NAV_LINKS.map((link) => (
              <NavLink key={link.href} href={link.href}>{link.label}</NavLink>
            ))}
            <div className="pt-4 border-t border-white/10">
              <a
                href="mailto:[ADD PUBLIC CONTACT EMAIL]"
                className="block text-xs font-mono text-white/60 hover:text-accent transition-colors px-3 py-2 rounded border border-white/10"
                rel="noopener noreferrer"
                target="_blank"
              >
                Contact me
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
