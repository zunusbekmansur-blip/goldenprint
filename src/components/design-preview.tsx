import type { DesignTemplate } from "@/lib/content";

export function DesignPreview({ d }: { d: DesignTemplate }) {
  return (
    <div
      className="@container relative flex aspect-[9/5] w-full overflow-hidden rounded-xl shadow-md"
      style={{ background: d.bg, color: d.fg }}
    >
      {d.layout === "split" && (
        <div className="absolute inset-y-0 right-0 w-2/5" style={{ background: d.accent }} />
      )}
      <div
        className={`relative z-10 flex w-full flex-col justify-center p-[7%] ${
          d.layout === "center" ? "items-center text-center" : "items-start"
        }`}
      >
        <div className="mb-[4%] h-[6%] w-[14%] rounded-full" style={{ background: d.accent }} />
        <div className="text-[8cqw] font-extrabold leading-tight">
          {d.headline}
        </div>
        <div className="mt-1 text-[4cqw] opacity-75">{d.sub}</div>
      </div>
    </div>
  );
}
