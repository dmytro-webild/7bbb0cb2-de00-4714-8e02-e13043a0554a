import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, Check, Copy, Mail } from "lucide-react";
import {
  HOME_ROUTE_META,
  THANK_YOU_ROUTE_META,
  updateRouteMetadata,
} from "@/utils/meta";

const SETUP_EMAIL = "support@tapline.services";
const SETUP_SUBJECT = "Google Review Card setup";
const SETUP_BODY = [
  "Hi TapLine,",
  "",
  "Here are my details to personalize my Google Review Cards:",
  "",
  "Business name: ",
  "Google review link: ",
  "",
  "(I've attached my logo if I'd like it printed on the card.)",
].join(String.fromCharCode(10));

const SETUP_MAILTO_HREF = `mailto:${SETUP_EMAIL}?subject=${encodeURIComponent(SETUP_SUBJECT)}&body=${encodeURIComponent(SETUP_BODY)}`;

const CHECKLIST_ITEMS = [
  "Use the email address you used at checkout.",
  "Include your business name and Google review link.",
  "Attach your logo if you want it printed.",
] as const;

type CopyStatus = "idle" | "copied" | "error";

export default function ThankYouPage() {
  const prefersReducedMotion = useReducedMotion();
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    updateRouteMetadata(THANK_YOU_ROUTE_META);
    window.scrollTo(0, 0);

    return () => {
      updateRouteMetadata(HOME_ROUTE_META);
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const scheduleReset = () => {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => {
      setCopyStatus("idle");
    }, 2500);
  };

  const handleCopyEmail = async () => {
    let copied = false;

    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        await navigator.clipboard.writeText(SETUP_EMAIL);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = SETUP_EMAIL;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.top = "0";
        textarea.style.left = "-9999px";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        copied = document.execCommand("copy");
        document.body.removeChild(textarea);
      } catch {
        copied = false;
      }
    }

    setCopyStatus(copied ? "copied" : "error");
    scheduleReset();
  };

  return (
    <div className="relative isolate min-h-svh w-full overflow-x-clip bg-background text-foreground flex flex-col">
      {/* Subtle blue ambient wash matching the site palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[26rem] bg-[radial-gradient(60%_55%_at_50%_0%,color-mix(in_srgb,var(--accent)_10%,transparent),transparent_72%)]"
      />

      {/* Minimal standalone brand header */}
      <header className="w-full px-4 pt-6 pb-2 sm:px-6 sm:pt-8">
        <div className="mx-auto flex w-full max-w-[36rem] items-center justify-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg px-2 py-1 text-foreground transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground font-mono text-[11px] font-bold">
              AI
            </span>
            <span className="text-[length:var(--text-body-lg)] font-medium tracking-tight">
              TapLine
            </span>
          </Link>
        </div>
      </header>

      {/* Main centered confirmation card */}
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-8 sm:px-6 sm:py-12">
        <div className="w-full max-w-[36rem]">
          <section
            aria-labelledby="thank-you-heading"
            className="kit-card w-full p-6 sm:p-9 shadow-sm"
          >
            {/* Subtle animated blue check */}
            <div className="mb-5 flex justify-center sm:mb-6">
              <motion.div
                initial={
                  prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }
                }
                animate={{ opacity: 1, scale: 1 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
                }
                className="relative flex size-14 items-center justify-center rounded-full bg-accent/10 ring-1 ring-accent/25 sm:size-16"
                aria-hidden="true"
              >
                {!prefersReducedMotion && (
                  <motion.span
                    initial={{ scale: 0.9, opacity: 0.45 }}
                    animate={{ scale: 1.35, opacity: 0 }}
                    transition={{
                      duration: 0.85,
                      delay: 0.1,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="pointer-events-none absolute inset-0 rounded-full border border-accent/40"
                  />
                )}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="size-7 text-accent sm:size-8"
                  aria-hidden="true"
                >
                  <motion.path
                    d="M5 12.5l4.5 4.5L19 7.5"
                    stroke="currentColor"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={
                      prefersReducedMotion
                        ? { pathLength: 1, opacity: 1 }
                        : { pathLength: 0, opacity: 0 }
                    }
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : {
                            pathLength: {
                              duration: 0.5,
                              delay: 0.12,
                              ease: [0.16, 1, 0.3, 1],
                            },
                            opacity: { duration: 0.15, delay: 0.1 },
                          }
                    }
                  />
                </svg>
              </motion.div>
            </div>

            {/* Heading & subtitle */}
            <div className="text-center mb-6 sm:mb-7">
              <h1
                id="thank-you-heading"
                className="text-[clamp(1.75rem,6vw,2.35rem)] font-medium leading-[1.1] tracking-[var(--heading-tracking)] text-foreground mb-2.5"
              >
                Thank you for your order!
              </h1>
              <p className="text-[15px] sm:text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground">
                One last step to personalize your Google Review Cards.
              </p>
            </div>

            {/* Short numbered checklist */}
            <div className="rounded-xl border border-foreground/10 bg-background/80 p-4 sm:p-5 mb-6">
              <ol className="space-y-3">
                {CHECKLIST_ITEMS.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[14px] sm:text-[15px] leading-snug text-foreground"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent/10 text-[12px] font-mono font-semibold text-accent ring-1 ring-accent/20"
                    >
                      {idx + 1}
                    </span>
                    <span className="pt-0.5">{item}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Prominent mailto action */}
            <a
              href={SETUP_MAILTO_HREF}
              className="btn-primary h-12 sm:h-[52px] w-full px-5 rounded-[var(--radius-button)] text-[15px] sm:text-[16px] font-semibold inline-flex items-center justify-center gap-2 shadow-md shadow-primary/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
            >
              <Mail className="size-4 shrink-0" aria-hidden="true" />
              <span>Email my card details</span>
            </a>

            {/* Visible email address + Copy email button */}
            <div className="mt-4 rounded-xl border border-foreground/10 bg-foreground/[0.03] p-3 sm:px-4 sm:py-3">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
                <div className="min-w-0 text-center sm:text-left">
                  <p className="text-[11px] font-mono uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-0.5">
                    Send to
                  </p>
                  <a
                    href={`mailto:${SETUP_EMAIL}`}
                    className="text-[14px] sm:text-[15px] font-medium text-foreground hover:text-accent underline decoration-foreground/20 underline-offset-2 transition-colors break-all"
                  >
                    {SETUP_EMAIL}
                  </a>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={
                    copyStatus === "copied"
                      ? "Email address copied"
                      : "Copy email address"
                  }
                  className="btn-secondary h-10 w-full sm:w-auto px-3.5 rounded-[var(--radius-button)] text-[13px] font-medium shrink-0 inline-flex items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
                >
                  {copyStatus === "copied" ? (
                    <>
                      <Check className="size-3.5 shrink-0" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="size-3.5 shrink-0" aria-hidden="true" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>
              </div>

              <div
                aria-live="polite"
                className="sr-only"
              >
                {copyStatus === "copied"
                  ? "support@tapline.services copied to clipboard."
                  : copyStatus === "error"
                    ? "Could not copy automatically. Select support@tapline.services to copy."
                    : ""}
              </div>

              {copyStatus === "error" && (
                <p className="mt-2 text-center sm:text-left text-[12px] text-muted-foreground">
                  Select the email address above to copy it.
                </p>
              )}
            </div>

            {/* Already sent reminder */}
            <p className="mt-5 text-center text-[13px] leading-relaxed text-muted-foreground">
              Already sent your details? You’re all set — no need to email again.
            </p>
          </section>

          {/* Back to Tapline link */}
          <div className="mt-6 flex justify-center">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-[length:var(--text-small)] font-medium text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <ArrowLeft className="size-4 shrink-0" aria-hidden="true" />
              <span>Back to Tapline</span>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
