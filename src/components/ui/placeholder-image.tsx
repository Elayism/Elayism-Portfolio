"use client";

import Image from "next/image";

type PlaceholderImageProps = {
  src?: string;
  alt: string;
  label?: string;
  width?: number;
  height?: number;
  className?: string;
  fallbackLabel?: string;
};

export function PlaceholderImage({
  src,
  alt,
  label,
  width,
  height,
  className,
  fallbackLabel = "Image placeholder",
}: PlaceholderImageProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-lg border border-white/10 bg-white/5 ${className ?? ""}`}
      style={{ width, height }}
    >
      {src && (
        <Image
          src={src}
          alt={alt}
          width={width ?? 400}
          height={height ?? 300}
          className="w-full h-full object-cover opacity-60 transition-opacity hover:opacity-80"
          priority={false}
          onError={(event) => {
            const target = event.currentTarget as HTMLImageElement;
            target.style.display = "none";
          }}
        />
      )}
      {label && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="text-white/40 text-xs font-mono tracking-widest uppercase bg-black/40 px-2 py-1 rounded backdrop-blur-sm border border-white/10">
            {label}
          </span>
        </div>
      )}
      <div className="absolute inset-0 flex items-center justify-center text-white/20 text-sm font-mono opacity-0 transition-opacity group-hover:opacity-100">
        {fallbackLabel}
      </div>
    </div>
  );
}
