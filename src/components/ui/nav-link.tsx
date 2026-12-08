"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export function NavLink({
  href,
  children,
  className,
  activeClassName,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  activeClassName?: string;
}) {
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const id = href.replace("#", "");
      const element = document.getElementById(id);
      if (!element) return;
      const rect = element.getBoundingClientRect();
      setIsActive(rect.top >= 0 && rect.top < 200);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [href]);

  return (
    <Link
      href={href}
      className={`text-white/70 hover:text-white transition-colors px-3 py-2 rounded-md ${isActive ? activeClassName ?? "bg-white/5" : ""} ${className ?? ""}`}
      onClick={(e) => {
        e.preventDefault();
        const id = href.replace("#", "");
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }}
    >
      {children}
    </Link>
  );
}
