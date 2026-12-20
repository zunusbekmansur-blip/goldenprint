import { useId } from "react";

export function Logo({ light }: { light?: boolean }) {
  const id = "lg" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return (
    <span className="flex items-center gap-2.5">
      <svg width="34" height="34" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#F5D77A" />
            <stop offset="1" stopColor="#D4AF37" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill="#111111" />
        <path
          d="M44 22a14 14 0 1 0 2 14H33v-6h20v4a21 21 0 1 1-4-17z"
          fill={`url(#${id})`}
        />
      </svg>
      <span className={`text-lg font-extrabold tracking-tight ${light ? "text-white" : "text-ink"}`}>
        Golden<span className="text-gold">Print</span>
      </span>
    </span>
  );
}
