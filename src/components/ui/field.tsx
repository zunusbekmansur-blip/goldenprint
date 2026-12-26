import { cn } from "@/lib/utils";

export const inputClass =
  "w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm text-ink placeholder:text-black/40 outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30";

export function Field({
  label,
  error,
  children,
  className,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={cn("block space-y-1.5", className)}>
      <span className="text-sm font-medium text-graphite">{label}</span>
      {children}
      {error && <span className="block text-xs text-red-600">{error}</span>}
    </label>
  );
}

export function SectionTitle({
  kicker,
  title,
  text,
  light,
}: {
  kicker?: string;
  title: string;
  text?: string;
  light?: boolean;
}) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      {kicker && (
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-gold">{kicker}</p>
      )}
      <h2 className={cn("text-3xl font-extrabold tracking-tight md:text-4xl", light && "text-white")}>
        {title}
      </h2>
      {text && <p className={cn("mt-4 text-base", light ? "text-white/70" : "text-black/60")}>{text}</p>}
    </div>
  );
}
