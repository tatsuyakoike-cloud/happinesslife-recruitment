import type { ReactNode } from "react";

export function Section({
  id,
  number,
  title,
  description,
  children,
}: {
  id: string;
  number?: number;
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-28">
      <div className="mb-5">
        <div className="flex items-center gap-3">
          {number !== undefined && (
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-600 text-sm font-bold text-white">
              {number}
            </span>
          )}
          <h2 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">{title}</h2>
        </div>
        {description && (
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:pl-11">{description}</p>
        )}
      </div>
      {children}
    </section>
  );
}

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-5 ${className}`}>
      {children}
    </div>
  );
}

export function StatCard({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div className="rounded-xl border border-teal-100 border-l-4 border-l-teal-500 bg-teal-50/40 p-4">
      <p className="text-xs font-medium text-teal-700">{label}</p>
      <p className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">{value}</p>
      {sub && <p className="mt-1 text-xs text-slate-600">{sub}</p>}
    </div>
  );
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-slate-700">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function FlowSteps({
  steps,
  variant = "neutral",
}: {
  steps: string[];
  variant?: "neutral" | "warning" | "success";
}) {
  const styles = {
    neutral: {
      dot: "bg-slate-400",
      line: "bg-slate-200",
      bg: "bg-slate-50",
      border: "border-slate-200",
    },
    warning: {
      dot: "bg-amber-500",
      line: "bg-amber-200",
      bg: "bg-amber-50",
      border: "border-amber-200",
    },
    success: {
      dot: "bg-teal-500",
      line: "bg-teal-200",
      bg: "bg-teal-50",
      border: "border-teal-200",
    },
  };
  const s = styles[variant];

  return (
    <div className="space-y-0">
      {steps.map((step, i) => (
        <div key={step} className="flex gap-3">
          <div className="flex flex-col items-center">
            <div className={`h-3 w-3 shrink-0 rounded-full ${s.dot}`} />
            {i < steps.length - 1 && <div className={`my-1 w-0.5 flex-1 min-h-[1.5rem] ${s.line}`} />}
          </div>
          <div className={`mb-3 flex-1 rounded-xl border px-3.5 py-2.5 ${s.bg} ${s.border}`}>
            <p className="text-sm leading-relaxed text-slate-800">{step}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function GapCompare({
  items,
}: {
  items: { current: string; ideal: string }[];
}) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div key={item.current} className="overflow-hidden rounded-xl border border-slate-200">
          <div className="flex items-start gap-2 bg-amber-50 px-3.5 py-2.5">
            <span className="mt-0.5 shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-700 bg-amber-100">
              現状
            </span>
            <p className="text-sm text-amber-900">{item.current}</p>
          </div>
          <div className="flex items-start gap-2 bg-teal-50 px-3.5 py-2.5">
            <span className="mt-0.5 shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-teal-700 bg-teal-100">
              理想
            </span>
            <p className="text-sm text-teal-900">{item.ideal}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function TopicCard({
  title,
  items,
  badge,
}: {
  title: string;
  items: string[];
  badge?: string;
}) {
  return (
    <Card>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <h3 className="text-sm font-bold text-slate-900">{title}</h3>
        {badge && (
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600">
            {badge}
          </span>
        )}
      </div>
      <BulletList items={items} />
    </Card>
  );
}

export function IssueCard({
  id,
  title,
  description,
}: {
  id: number;
  title: string;
  description: string;
}) {
  return (
    <Card className="border-l-4 border-l-red-400">
      <div className="flex items-start gap-3">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-100 text-xs font-bold text-red-700">
          {id}
        </span>
        <div>
          <h3 className="text-sm font-bold text-slate-900">{title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{description}</p>
        </div>
      </div>
    </Card>
  );
}

export function AgendaItem({
  step,
  title,
  items,
}: {
  step: number;
  title: string;
  items: string[];
}) {
  return (
    <div className="relative pl-8">
      <div className="absolute left-0 top-0 flex h-6 w-6 items-center justify-center rounded-full bg-teal-600 text-xs font-bold text-white">
        {step}
      </div>
      <div className="absolute left-[11px] top-7 bottom-0 w-0.5 bg-teal-100 last:hidden" />
      <Card className="mb-4">
        <h3 className="text-sm font-bold text-slate-900">{title}</h3>
        <ul className="mt-2.5 space-y-1.5">
          {items.map((item) => (
            <li key={item} className="text-sm text-slate-600 before:mr-2 before:text-teal-400 before:content-['·']">
              {item}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

export function ExternalLink({
  href,
  children,
  className = "",
  variant = "default",
}: {
  href: string;
  children: ReactNode;
  className?: string;
  variant?: "default" | "button" | "button-outline";
}) {
  const variants = {
    default: "inline-flex items-center gap-1 text-teal-700 underline decoration-teal-300 underline-offset-2 hover:text-teal-900",
    button:
      "inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-teal-700",
    "button-outline":
      "inline-flex items-center justify-center gap-1.5 rounded-xl border border-teal-200 bg-white px-4 py-2.5 text-sm font-medium text-teal-700 transition hover:bg-teal-50",
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${variants[variant]} ${className}`}
    >
      {children}
      <span aria-hidden="true" className="text-[10px] opacity-70">
        ↗
      </span>
    </a>
  );
}

export function LinkCard({
  label,
  url,
  note,
}: {
  label: string;
  url: string;
  note?: string;
}) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 transition hover:border-teal-300 hover:bg-teal-50/50"
    >
      <div className="min-w-0">
        <p className="text-sm font-medium text-slate-900 group-hover:text-teal-800">{label}</p>
        <p className="mt-0.5 truncate text-xs text-slate-500">{url.replace(/^https?:\/\//, "")}</p>
        {note && <p className="mt-1.5 text-xs leading-relaxed text-slate-500">{note}</p>}
      </div>
      <span className="mt-0.5 shrink-0 text-teal-600 opacity-60 group-hover:opacity-100">↗</span>
    </a>
  );
}
