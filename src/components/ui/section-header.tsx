"use client";

export function SectionHeader({
  title,
  description,
  className,
}: {
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div className={`mb-12 ${className ?? ""}`}>
      <h2
        className="text-3xl md:text-4xl font-semibold tracking-tight text-white mb-3"
        id={title.toLowerCase().replace(/\s+/g, "-")}
      >
        {title}
      </h2>
      {description && (
        <p className="text-lg text-white/60 max-w-2xl">{description}</p>
      )}
    </div>
  );
}
