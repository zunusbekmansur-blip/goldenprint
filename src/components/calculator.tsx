"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { Calculator as CalcIcon, Send } from "lucide-react";
import { calculate, getService, services } from "@/lib/services";
import { cn, formatKzt } from "@/lib/utils";
import { Button } from "./ui/button";
import { Field, inputClass } from "./ui/field";
import { ServiceIcon } from "./icon";

export function Calculator() {
  const params = useSearchParams();
  const router = useRouter();
  const initial = getService(params.get("service") || "") ?? services[0];
  const [slug, setSlug] = useState(initial.slug);
  const s = getService(slug)!;
  const [sizeId, setSizeId] = useState(s.sizes[0].id);
  const [materialId, setMaterialId] = useState(s.materials[0].id);
  const [qty, setQty] = useState(s.minQty);
  const [width, setWidth] = useState(3);
  const [height, setHeight] = useState(1);
  const [design, setDesign] = useState(false);

  function pick(next: string) {
    const n = getService(next)!;
    setSlug(next);
    setSizeId(n.sizes[0].id);
    setMaterialId(n.materials[0].id);
    setQty(n.minQty);
    setDesign(false);
  }

  const res = useMemo(
    () => calculate({ slug, sizeId, materialId, qty, design, width, height }),
    [slug, sizeId, materialId, qty, design, width, height],
  );

  const summary = [
    s.title,
    s.mode === "area" ? `${width}×${height} м` : s.sizes.find((x) => x.id === sizeId)?.label,
    s.materials.length > 1 ? s.materials.find((x) => x.id === materialId)?.label : null,
    design ? "нужен дизайн" : null,
  ]
    .filter(Boolean)
    .join(", ");

  function order() {
    const q = new URLSearchParams({
      service: s.title,
      quantity: `${qty} ${s.mode === "area" ? "шт" : s.unit}`,
      details: summary,
      estimate: formatKzt(res.total),
    });
    router.push(`/zakaz/?${q.toString()}`);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
      <div className="space-y-8 rounded-3xl bg-white p-6 md:p-8">
        <div>
          <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-black/50">1. Продукт</h2>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {services.map((x) => (
              <button
                key={x.slug}
                type="button"
                onClick={() => pick(x.slug)}
                className={cn(
                  "flex flex-col items-center gap-2 rounded-2xl border p-3 text-center text-xs font-semibold transition",
                  slug === x.slug ? "border-gold bg-gold/10" : "border-black/10 hover:border-gold/50",
                )}
                aria-pressed={slug === x.slug}
              >
                <ServiceIcon name={x.icon} className="size-6 text-gold" />
                {x.title}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {s.mode === "area" ? (
            <>
              <Field label="Ширина, м">
                <input type="number" min={0.3} step={0.1} value={width} onChange={(e) => setWidth(+e.target.value)} className={inputClass} />
              </Field>
              <Field label="Высота, м">
                <input type="number" min={0.3} step={0.1} value={height} onChange={(e) => setHeight(+e.target.value)} className={inputClass} />
              </Field>
            </>
          ) : (
            <Field label="2. Что печатаем" className={s.materials.length > 1 ? "" : "sm:col-span-2"}>
              <select value={sizeId} onChange={(e) => setSizeId(e.target.value)} className={inputClass}>
                {s.sizes.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
              </select>
            </Field>
          )}
          {s.materials.length > 1 && (
            <Field label="3. Материал">
              <select value={materialId} onChange={(e) => setMaterialId(e.target.value)} className={inputClass}>
                {s.materials.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
              </select>
            </Field>
          )}
          <Field label={s.mode === "area" ? "Количество" : `Количество, ${s.unit}`} className="sm:col-span-2">
            <div className="flex items-center gap-4">
              <input
                type="range"
                min={s.minQty}
                max={s.mode === "area" ? 20 : s.unit === "шт" ? 1000 : 50}
                step={1}
                value={qty}
                onChange={(e) => setQty(+e.target.value)}
                className="flex-1 accent-[#D4AF37]"
              />
              <input type="number" min={s.minQty} value={qty} onChange={(e) => setQty(+e.target.value)} className={cn(inputClass, "w-28")} aria-label="Тираж" />
            </div>
          </Field>
        </div>

        <div className="flex flex-wrap gap-3">
          {[
            s.designPrice ? { v: design, set: setDesign, l: `Нужен дизайн (+${formatKzt(s.designPrice)})` } : null,
          ]
            .filter((x): x is NonNullable<typeof x> => Boolean(x))
            .map((o) => (
              <label key={o.l} className={cn("flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm", o.v ? "border-gold bg-gold/10" : "border-black/10")}>
                <input type="checkbox" checked={o.v} onChange={(e) => o.set(e.target.checked)} className="accent-[#D4AF37]" />
                {o.l}
              </label>
            ))}
        </div>
      </div>

      <aside className="h-fit rounded-3xl bg-ink p-7 text-white lg:sticky lg:top-24">
        <CalcIcon className="size-8 text-gold" />
        <p className="mt-4 text-sm text-white/60">Стоимость по прайсу, от</p>
        <p className="mt-1 text-4xl font-extrabold text-gold" aria-live="polite">{formatKzt(res.total)}</p>
        <p className="mt-2 text-sm text-white/60">
          ≈ {formatKzt(res.unitPrice)} за {s.mode === "area" ? "изделие" : s.unit}
        </p>
        <p className="mt-4 border-t border-white/10 pt-4 text-sm text-white/70">{summary}</p>
        <p className="mt-2 text-xs text-white/40">Срок: {s.days}. Большие тиражи — расчёт индивидуально</p>
        <Button onClick={order} size="lg" className="mt-6 w-full">
          <Send className="size-4" /> Оформить заказ
        </Button>
        <p className="mt-3 text-center text-xs text-white/40">Точную цену подтвердит менеджер после проверки макета</p>
      </aside>
    </div>
  );
}
