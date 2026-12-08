"use client";

export function Badge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-white/10 px-2.5 py-0.5 text-xs font-mono text-white/60 bg-white/5 ${className ?? ""}`}
    >
      {children}
    </span>
  );
}
