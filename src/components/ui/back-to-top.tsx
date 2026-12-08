"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronUp } from "lucide-react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <Link
      href="#"
      onClick={(e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }}
      className="fixed bottom-8 right-8 z-50 rounded-full bg-accent text-black px-4 py-2.5 text-xs font-bold opacity-0 translate-y-10 transition-all duration-300 opacity-100 translate-y-0 hover:bg-lime-300 shadow-lg shadow-accent/40"
      aria-label="Back to top"
    >
      <ChevronUp className="w-4 h-4" />
    </Link>
  );
}
