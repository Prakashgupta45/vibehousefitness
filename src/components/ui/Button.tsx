import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowRight, type LucideIcon } from "lucide-react";
import { cn } from "../../utils/cn";

type Variant = "primary" | "outline" | "dark";

const styles: Record<Variant, string> = {
  primary: "notch bg-ember text-ink before:bg-bone focus-visible:[clip-path:none]",
  outline: "border border-bone/30 text-bone before:bg-bone hover:text-ink hover:border-bone focus-visible:text-bone",
  dark: "notch bg-ink text-bone before:bg-bone hover:text-ink focus-visible:[clip-path:none]",
};

type Common = {
  variant?: Variant;
  icon?: LucideIcon | null;
  children: ReactNode;
  className?: string;
};

type Props = Common &
  (
    | ({ href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof Common>)
    | ({ href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof Common>)
  );

export function Button({ variant = "primary", icon: Icon = ArrowRight, children, className, ...props }: Props) {
  const classes = cn(
    "group relative isolate inline-flex min-h-12 items-center justify-center gap-3 overflow-hidden px-6 py-3",
    "text-xs font-extrabold uppercase tracking-[0.18em] transition-[color,border-color,transform] duration-300 active:scale-[0.97]",
    // sliding fill on hover
    "before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:transition-transform before:duration-500 before:ease-[cubic-bezier(.2,.8,.2,1)] hover:before:scale-x-100",
    styles[variant],
    className,
  );

  const content = (
    <>
      <span>{children}</span>
      {Icon && <Icon aria-hidden className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />}
    </>
  );

  if (props.href !== undefined) {
    return (
      <a className={classes} {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {content}
    </button>
  );
}
