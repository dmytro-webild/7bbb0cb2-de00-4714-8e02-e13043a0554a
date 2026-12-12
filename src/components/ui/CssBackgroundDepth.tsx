export default function CssBackgroundDepth() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
    >
      {/* Radial Gradient Glow Orbs */}
      <div aria-hidden="true" className="absolute -top-[12%] -right-[8%] h-[55vw] max-h-[650px] w-[55vw] max-w-[650px] rounded-full bg-[radial-gradient(circle_at_center,var(--particle-a,#38bdf8)_0%,transparent_70%)] opacity-25 blur-3xl animate-pulse motion-reduce:animate-none" />
      <div aria-hidden="true" className="absolute top-[35%] -left-[10%] h-[50vw] max-h-[600px] w-[50vw] max-w-[600px] rounded-full bg-[radial-gradient(circle_at_center,var(--particle-b,#2563eb)_0%,transparent_70%)] opacity-20 blur-3xl" />
      <div aria-hidden="true" className="absolute top-[70%] right-[2%] h-[45vw] max-h-[550px] w-[45vw] max-w-[550px] rounded-full bg-[radial-gradient(circle_at_center,var(--particle-c,#0284c7)_0%,transparent_70%)] opacity-20 blur-3xl animate-pulse motion-reduce:animate-none" />

      {/* SVG Background Grid Pattern */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.05] stroke-foreground"
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="100%"
      >
        <defs>
          <pattern
            id="bg-grid-pattern"
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 48 0 L 0 0 0 48"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
            <circle cx="48" cy="48" r="1.5" fill="currentColor" opacity="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#bg-grid-pattern)" />
      </svg>
    </div>
  );
}
