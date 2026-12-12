"use client";

import type { ReactNode } from "react";
import Media from "@/components/kit/Media";

type FluidPanelProps = {
  seed?: number;
  speed?: number;
  lift?: number;
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
  children?: ReactNode;
};

export default function FluidPanel({
  imageSrc,
  imageAlt = "",
  className = "",
  children,
}: FluidPanelProps) {
  return (
    <div className={`relative isolate overflow-hidden ${imageSrc ? "bg-muted" : "bg-card/90 border border-border/50"} ${className}`}>
      {imageSrc ? (
        <>
          <Media
            src={imageSrc}
            alt={imageAlt}
            aria-hidden={imageAlt === ""}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 -z-10 h-full w-full object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/20" />
        </>
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(120%_90%_at_20%_20%,color-mix(in_srgb,var(--accent)_22%,transparent)_0%,var(--accent)/0.1_45%,transparent_75%),radial-gradient(90%_90%_at_80%_80%,color-mix(in_srgb,var(--primary)_15%,transparent)_0%,transparent_60%)]"
        />
      )}
      {children}
    </div>
  );
}
