import { Star } from "lucide-react";

export default function CssNfcCardVisual({ className = "" }: { className?: string }) {
  return (
    <div className={`relative isolate select-none ${className}`}>
      {/* 3D Perspective Wrapper */}
      <div className="group perspective-[1000px] w-full max-w-[340px] sm:max-w-[380px]">
        <div className="relative h-[210px] sm:h-[235px] w-full rounded-[var(--radius-card)] border border-border/80 bg-gradient-to-br from-card via-secondary/70 to-background p-5 shadow-[0_20px_50px_rgba(0,0,0,0.6),inset_0_1px_1px_color-mix(in_srgb,var(--foreground)_15%,transparent)] transition-transform duration-500 ease-out transform lg:rotate-x-[10deg] lg:-rotate-y-[14deg] lg:rotate-z-[3deg] group-hover:rotate-x-0 group-hover:rotate-y-0 group-hover:rotate-z-0 motion-reduce:transform-none overflow-hidden">
          {/* Reflective Specular Sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-full bg-gradient-to-tr from-transparent via-foreground/10 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100"
          />

          {/* Card Top Row: Google Review Stars & Contactless Icon */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 rounded-full bg-foreground/[0.08] px-3 py-1 backdrop-blur-md border border-foreground/10">
              {/* Official Google G Logo SVG */}
              <svg className="size-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z" />
                <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.29v3.15C3.26 21.3 7.31 24 12 24z" />
                <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.29C.47 8.21 0 10.05 0 12s.47 3.79 1.29 5.42l3.99-3.15z" />
                <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.58l3.99 3.15c.95-2.83 3.6-4.98 6.72-4.98z" />
              </svg>
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={11} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
            </div>

            {/* Contactless NFC Icon */}
            <svg className="size-6 text-primary opacity-90" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 9a6 6 0 0 1 0 6" />
              <path d="M9.5 7a10 10 0 0 1 0 10" />
              <path d="M13 5a14 14 0 0 1 0 14" />
              <path d="M16.5 3a18 18 0 0 1 0 18" />
            </svg>
          </div>

          {/* Card Middle: Gold NFC Chip & Tap Symbol */}
          <div className="mt-4 flex items-center justify-between">
            {/* Metallic Gold NFC Microchip Graphic */}
            <div className="relative h-9 w-12 rounded-md bg-gradient-to-tr from-amber-600 via-amber-300 to-yellow-500 border border-amber-200/50 p-1 shadow-inner">
              <div className="h-full w-full rounded-[2px] border border-amber-800/40 grid grid-cols-2 gap-0.5 opacity-80">
                <div className="border-r border-b border-amber-800/40" />
                <div className="border-b border-amber-800/40" />
                <div className="border-r border-amber-800/40" />
                <div />
              </div>
            </div>

            {/* Tap Phone Badge */}
            <div className="text-right">
              <span className="inline-block text-[10px] font-semibold tracking-widest text-primary uppercase font-[family-name:var(--font-heading)]">
                TAP PHONE HERE
              </span>
              <p className="text-[11px] font-[family-name:var(--font-label)] text-muted-foreground">Instant Google Review</p>
            </div>
          </div>

          {/* Card Bottom: Shop Branding & QR Fallback */}
          <div className="mt-5 flex items-end justify-between border-t border-border/80 pt-3">
            <div>
              <p className="text-xs font-semibold tracking-wider text-foreground uppercase font-[family-name:var(--font-heading)]">TAPLINE NFC CARD</p>
              <p className="text-[10px] text-muted-foreground font-[family-name:var(--font-body)]">Custom Google Review Chip</p>
            </div>

            {/* QR Code Fallback SVG Graphic */}
            <div className="rounded bg-white p-1 shadow">
              <svg className="size-6 text-black" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M2 2h8v8H2V2zm2 2v4h4V4H4zm9-2h8v8h-8V2zm2 2v4h4V4h-4zM2 14h8v8H2v-8zm2 2v4h4v-4H4zm13-2h3v3h-3v-3zm0 5h5v3h-5v-3zm-4-5h3v8h-3v-8z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Ambient Shadow Underneath */}
        <div aria-hidden="true" className="mx-auto mt-3 h-3 w-4/5 rounded-full bg-primary/20 blur-md" />
      </div>
    </div>
  );
}
