import { cn } from "../../utils/cn";

/** `compact` trims the wordmark on phones so it shares the header with the buttons. */
export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", compact && "gap-2 sm:gap-2.5", className)}>
      <svg aria-hidden viewBox="0 0 40 36" className={cn("h-8 w-auto shrink-0", compact && "h-7 sm:h-8")}>
        <path d="M0 0h11l9 22 4-9.5h11L25.5 36h-11z" fill="#ff5a1f" />
        <path d="M29 0h11l-4 9H25z" fill="#f3efe8" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={cn("display text-[1.6rem] tracking-[0.04em]", compact && "text-[1.4rem] sm:text-[1.6rem]")}>
          Vibehouse
        </span>
        <span className="eyebrow mt-0.5 text-[0.55rem] tracking-[0.62em] text-ember">Fitness</span>
      </span>
    </span>
  );
}
