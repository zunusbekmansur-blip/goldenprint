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
  const [qty, setQty] = useState(s.minQty * 2);
  const [width, setWidth] = useState(3);
  const [height, setHeight] = useState(1);
  const [doubleSided, setDoubleSided] = useState(false);
  const [urgent, setUrgent] = useState(false);
  const [design, setDesign] = useState(false);

  function pick(next: string) {
    const n = getService(next)!;
    setSlug(next);
    setSizeId(n.sizes[0].id);
    setMaterialId(n.materials[0].id);
    setQty(n.mode === "area" ? 1 : n.minQty * 2);
    setDoubleSided(false);
  }

  const res = useMemo(
    () => calculate({ slug, sizeId, materialId, qty, doubleSided, urgent, design, width, height }),
    [slug, sizeId, materialId, qty, doubleSided, urgent, design, width, height],
  );

  const summary = [
    s.title,
    s.mode === "area" ? `${width}×${height} м` : s.sizes.find((x) => x.id === sizeId)?.label,
    s.materials.find((x) => x.id === materialId)?.label,
    doubleSided ? "двусторонняя" : null,
    urgent ? "срочно" : null,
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
            <Field label="2. Формат">
              <select value={sizeId} onChange={(e) => setSizeId(e.target.value)} className={inputClass}>
                {s.sizes.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
              </select>
            </Field>
          )}
          <Field label="3. Материал">
            <select value={materialId} onChange={(e) => setMaterialId(e.target.value)} className={inputClass}>
              {s.materials.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
            </select>
          </Field>
          <Field label={`4. Тираж (мин. ${s.minQty})`} className="sm:col-span-2">
            <div className="flex items-center gap-4">
              <input
                type="range"
                min={s.minQty}
                max={s.mode === "area" ? 20 : Math.max(2000, s.minQty * 20)}
                step={s.mode === "area" || s.minQty < 10 ? 1 : 10}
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
            s.doubleSidedK ? { v: doubleSided, set: setDoubleSided, l: "Двусторонняя печать" } : null,
            { v: urgent, set: setUrgent, l: "Срочно (+50%)" },
            { v: design, set: setDesign, l: "Нужен дизайн (+5 000 ₸)" },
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
        <p className="mt-4 text-sm text-white/60">Ориентировочная стоимость</p>
        <p className="mt-1 text-4xl font-extrabold text-gold" aria-live="polite">{formatKzt(res.total)}</p>
        <p className="mt-2 text-sm text-white/60">
          ≈ {formatKzt(res.unitPrice)} за {s.mode === "area" ? "изделие" : s.unit}
          {res.discount > 0 && <span className="ml-2 rounded-full bg-gold/20 px-2 py-0.5 text-xs text-gold-light">скидка {res.discount}%</span>}
        </p>
        <p className="mt-4 border-t border-white/10 pt-4 text-sm text-white/70">{summary}</p>
        <p className="mt-2 text-xs text-white/40">Срок: {urgent ? "в день обращения" : s.days}</p>
        <Button onClick={order} size="lg" className="mt-6 w-full">
          <Send className="size-4" /> Оформить заказ
        </Button>
        <p className="mt-3 text-center text-xs text-white/40">Точную цену подтвердит менеджер после проверки макета</p>
      </aside>
    </div>
  );
}
