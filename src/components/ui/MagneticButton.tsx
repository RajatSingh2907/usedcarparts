type MagneticButtonProps = {
  href: string;
  label: string;
  variant?: "primary" | "outline";
  className?: string;
};

function cx(...classes: Array<string | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export default function MagneticButton({ href, label, variant = "primary", className }: MagneticButtonProps) {
  const classes = cx(
    variant === "primary"
      ? "inline-flex h-14 items-center justify-center rounded-xl bg-gradient-to-r from-cyan-500 via-blue-500 to-sky-700 px-9 text-base font-semibold uppercase tracking-[0.08em] text-white shadow-[0_18px_36px_-14px_rgba(14,165,233,0.68)] ring-1 ring-white/15 transition-all duration-200 hover:-translate-y-0.5 hover:from-cyan-400 hover:via-blue-500 hover:to-sky-800 hover:shadow-[0_22px_44px_-16px_rgba(14,165,233,0.78)] active:scale-[0.98]"
      : "inline-flex h-14 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 px-9 text-base font-semibold uppercase tracking-[0.08em] text-primary shadow-[0_16px_34px_-18px_rgba(0,66,96,0.58)] backdrop-blur-sm transition-transform duration-150 hover:border-primary/30 hover:bg-primary/15 hover:shadow-[0_20px_40px_-18px_rgba(0,66,96,0.68)] dark:border-white/25 dark:bg-white/10 dark:text-white dark:shadow-[0_18px_36px_-18px_rgba(14,165,233,0.42)]",
    className,
  );

  return (
    <a href={href} className={classes}>
      <span className={variant === "primary" ? "text-white" : undefined}>
        {label}
      </span>
    </a>
  );
}
