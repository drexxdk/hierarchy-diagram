import { motion } from "motion/react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type FadeInProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  className?: string;
};

type SurfaceProps = ComponentPropsWithoutRef<"div"> & {
  children: ReactNode;
};

type ActionLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
};

type CodeWindowProps = {
  title: string;
  code: string;
  caption?: string;
};

type FeatureCardProps = {
  title: string;
  description: string;
};

type MetricProps = {
  value: string;
  label: string;
};

export function FadeIn({ children, delay = 0, className }: FadeInProps) {
  return (
    <motion.div
      className={["min-w-0 max-w-full", className].filter(Boolean).join(" ")}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div className={className}>
      <div className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-sky-700">
        {eyebrow}
      </div>
      <h2 className="pt-3 text-3xl font-semibold tracking-[-0.04em] text-slate-950 sm:text-4xl">
        {title}
      </h2>
      <p className="max-w-3xl pt-3 text-base leading-7 text-slate-600">
        {description}
      </p>
    </div>
  );
}

export function Surface({ children, className, ...rest }: SurfaceProps) {
  return (
    <div
      {...rest}
      className={[
        "min-w-0 max-w-full rounded-[1.75rem] border border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.06)]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  );
}

export function ActionLink({
  href,
  children,
  variant = "primary",
}: ActionLinkProps) {
  const variantClassName =
    variant === "primary"
      ? "border-sky-700 bg-sky-700 text-white hover:bg-sky-800 hover:border-sky-800"
      : variant === "secondary"
        ? "border-slate-300 bg-white text-slate-950 hover:border-slate-400 hover:bg-slate-50"
        : "border-transparent bg-transparent text-sky-700 hover:bg-sky-50";

  return (
    <motion.a
      href={href}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      className={`inline-flex items-center justify-center rounded-full border px-5 py-3 text-sm font-semibold transition-colors ${variantClassName}`}
    >
      {children}
    </motion.a>
  );
}

export function CodeWindow({ title, code, caption }: CodeWindowProps) {
  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-slate-800 bg-slate-950 text-slate-100 shadow-[0_20px_60px_rgba(15,23,42,0.18)]">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </div>
        <div className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400">
          {title}
        </div>
      </div>
      <pre className="overflow-x-auto px-5 py-5 text-sm leading-7 text-slate-100">
        <code>{code}</code>
      </pre>
      {caption ? (
        <div className="border-t border-white/10 px-5 py-4 text-sm text-slate-400">
          {caption}
        </div>
      ) : null}
    </div>
  );
}

export function FeatureCard({ title, description }: FeatureCardProps) {
  return (
    <Surface className="h-full p-6">
      <h3 className="text-lg font-semibold text-slate-950">{title}</h3>
      <p className="pt-3 text-sm leading-6 text-slate-600">{description}</p>
    </Surface>
  );
}

export function Metric({ value, label }: MetricProps) {
  return (
    <div className="rounded-[1.25rem] border border-slate-200 bg-white/90 px-5 py-4 shadow-[0_10px_30px_rgba(15,23,42,0.04)]">
      <div className="text-2xl font-semibold tracking-[-0.04em] text-slate-950">
        {value}
      </div>
      <div className="pt-1 text-sm text-slate-600">{label}</div>
    </div>
  );
}
