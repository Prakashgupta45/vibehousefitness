import { cn } from "../../utils/cn";

export function SectionLabel({ index, children, className }: { index: string; children: string; className?: string }) {
  return (
    <p className={cn("eyebrow flex items-center gap-3 text-ash", className)}>
      <span className="text-ember">{index}</span>
      <span aria-hidden className="h-px w-10 bg-current opacity-40" />
      <span>{children}</span>
    </p>
  );
}
