"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Stage, Layer, Rect, Text, Circle, Star, Image as KImage, Transformer } from "react-konva";
import type Konva from "konva";
import {
  ArrowDown,
  ArrowUp,
  Circle as CircleIcon,
  Download,
  ImagePlus,
  Send,
  Square,
  Star as StarIcon,
  Trash2,
  Type,
} from "lucide-react";
import { designs } from "@/lib/content";
import { Button } from "../ui/button";
import { Field, inputClass } from "../ui/field";

type Base = { id: string; x: number; y: number; rotation?: number; scaleX?: number; scaleY?: number; fill: string };
type El =
  | (Base & { type: "text"; text: string; fontSize: number; fontStyle: string })
  | (Base & { type: "rect"; width: number; height: number })
  | (Base & { type: "circle"; radius: number })
  | (Base & { type: "star"; radius: number })
  | (Base & { type: "image"; src: string; width: number; height: number });

const formats = [
  { id: "card", label: "Визитка 90×50 мм", w: 900, h: 500 },
  { id: "a5", label: "Листовка А5", w: 600, h: 848 },
  { id: "sticker", label: "Наклейка 10×10 см", w: 700, h: 700 },
  { id: "tee", label: "Принт на футболку А4", w: 620, h: 877 },
];

const uid = () => Math.random().toString(36).slice(2, 9);

function fromTemplate(id: string | null, w: number, h: number): { bg: string; els: El[] } {
  const d = designs.find((x) => x.id === id) ?? designs[0];
  const center = d.layout === "center";
  const els: El[] = [];
  if (d.layout === "split") els.push({ id: uid(), type: "rect", x: w * 0.62, y: 0, width: w * 0.38, height: h, fill: d.accent });
  els.push({ id: uid(), type: "rect", x: center ? w / 2 - 50 : 70, y: h * 0.3, width: 100, height: 12, fill: d.accent });
  els.push({ id: uid(), type: "text", x: center ? w * 0.1 : 70, y: h * 0.38, text: d.headline, fontSize: Math.round(w / 12), fontStyle: "bold", fill: d.fg });
  els.push({ id: uid(), type: "text", x: center ? w * 0.1 : 70, y: h * 0.38 + w / 9, text: d.sub, fontSize: Math.round(w / 26), fontStyle: "normal", fill: d.fg });
  return { bg: d.bg, els };
}

function UrlImage({ el, ...rest }: { el: Extract<El, { type: "image" }> } & Record<string, unknown>) {
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  useEffect(() => {
    const i = new window.Image();
    i.onload = () => setImg(i);
    i.src = el.src;
  }, [el.src]);
  return img ? <KImage image={img} {...el} {...rest} /> : null;
}

export default function Editor() {
  const params = useSearchParams();
  const router = useRouter();
  const [initial] = useState(() => {
    const t = params.get("t");
    const f = t?.startsWith("st-") ? formats[2] : t?.startsWith("tee-") ? formats[3] : t?.startsWith("fly-") || t?.startsWith("gr-") ? formats[1] : formats[0];
    return { f, ...fromTemplate(t, f.w, f.h) };
  });
  const [format, setFormat] = useState(initial.f);
  const [bg, setBg] = useState(initial.bg);
  const [els, setEls] = useState<El[]>(initial.els);
  const [sel, setSel] = useState<string | null>(null);
  const [scale, setScale] = useState(1);
  const wrap = useRef<HTMLDivElement>(null);
  const stage = useRef<Konva.Stage>(null);
  const tr = useRef<Konva.Transformer>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  // адаптивный масштаб
  useEffect(() => {
    const on = () => {
      if (!wrap.current) return;
      setScale(Math.min(1, (wrap.current.clientWidth - 2) / format.w, 640 / format.h));
    };
    on();
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, [format]);

  useEffect(() => {
    const node = sel ? stage.current?.findOne("#" + sel) : null;
    tr.current?.nodes(node ? [node] : []);
    tr.current?.getLayer()?.batchDraw();
  }, [sel, els]);

  const selected = els.find((e) => e.id === sel);
  const update = (id: string, patch: Partial<El>) =>
    setEls((list) => list.map((e) => (e.id === id ? ({ ...e, ...patch } as El) : e)));

  function add(el: El) {
    setEls((l) => [...l, el]);
    setSel(el.id);
  }

  function move(dir: 1 | -1) {
    if (!sel) return;
    setEls((l) => {
      const i = l.findIndex((e) => e.id === sel);
      const j = i + dir;
      if (j < 0 || j >= l.length) return l;
      const c = [...l];
      [c[i], c[j]] = [c[j], c[i]];
      return c;
    });
  }

  function onUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f || !f.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      const src = String(reader.result);
      const i = new window.Image();
      i.onload = () => {
        const k = Math.min(1, (format.w * 0.5) / i.width);
        add({ id: uid(), type: "image", src, x: 40, y: 40, width: i.width * k, height: i.height * k, fill: "" });
      };
      i.src = src;
    };
    reader.readAsDataURL(f);
    e.target.value = "";
  }

  function exportPng() {
    setSel(null);
    return new Promise<string>((resolve) =>
      requestAnimationFrame(() => resolve(stage.current!.toDataURL({ pixelRatio: 3 / scale }))),
    );
  }

  async function download() {
    const url = await exportPng();
    const a = document.createElement("a");
    a.href = url;
    a.download = `goldenprint-${format.id}.png`;
    a.click();
  }

  async function toOrder() {
    const url = await exportPng();
    try {
      sessionStorage.setItem("gp-design", url);
    } catch {
      /* слишком большой файл — пользователь может скачать PNG */
    }
    const q = new URLSearchParams({ service: format.label, details: "Макет из онлайн-конструктора", fromEditor: "1" });
    router.push(`/zakaz/?${q.toString()}`);
  }

  const common = (el: El) => ({
    id: el.id,
    draggable: true,
    onClick: () => setSel(el.id),
    onTap: () => setSel(el.id),
    onDragEnd: (e: Konva.KonvaEventObject<DragEvent>) => update(el.id, { x: e.target.x(), y: e.target.y() }),
    onTransformEnd: (e: Konva.KonvaEventObject<Event>) => {
      const n = e.target;
      update(el.id, { x: n.x(), y: n.y(), rotation: n.rotation(), scaleX: n.scaleX(), scaleY: n.scaleY() });
    },
  });

  return (
    <div className="grid gap-6 lg:grid-cols-[260px_1fr_280px]">
      {/* Инструменты */}
      <div className="space-y-4 rounded-3xl bg-white p-5">
        <Field label="Формат">
          <select
            className={inputClass}
            value={format.id}
            onChange={(e) => {
              const f = formats.find((x) => x.id === e.target.value)!;
              setFormat(f);
            }}
          >
            {formats.map((f) => <option key={f.id} value={f.id}>{f.label}</option>)}
          </select>
        </Field>
        <Field label="Цвет фона">
          <input type="color" value={bg} onChange={(e) => setBg(e.target.value)} className="h-11 w-full cursor-pointer rounded-xl border border-black/10" />
        </Field>
        <div className="grid grid-cols-2 gap-2">
          <Tool icon={Type} label="Текст" onClick={() => add({ id: uid(), type: "text", x: 60, y: 60, text: "Ваш текст", fontSize: 48, fontStyle: "bold", fill: "#D4AF37" })} />
          <Tool icon={ImagePlus} label="Логотип/фото" onClick={() => fileInput.current?.click()} />
          <Tool icon={Square} label="Квадрат" onClick={() => add({ id: uid(), type: "rect", x: 80, y: 80, width: 160, height: 100, fill: "#D4AF37" })} />
          <Tool icon={CircleIcon} label="Круг" onClick={() => add({ id: uid(), type: "circle", x: 150, y: 150, radius: 60, fill: "#F5D77A" })} />
          <Tool icon={StarIcon} label="Звезда" onClick={() => add({ id: uid(), type: "star", x: 150, y: 150, radius: 60, fill: "#D4AF37" })} />
        </div>
        <input ref={fileInput} type="file" accept="image/*" className="hidden" onChange={onUpload} />
        <p className="text-xs text-black/50">Совет: для печати загружайте логотип в PNG с прозрачным фоном.</p>
      </div>

      {/* Холст */}
      <div ref={wrap} className="flex min-h-[320px] items-center justify-center overflow-hidden rounded-3xl bg-[repeating-conic-gradient(#eee_0_25%,#fafafa_0_50%)] bg-[length:24px_24px] p-4">
        <div className="shadow-2xl" style={{ width: format.w * scale, height: format.h * scale }}>
          <Stage
            ref={stage}
            width={format.w * scale}
            height={format.h * scale}
            scaleX={scale}
            scaleY={scale}
            onMouseDown={(e) => e.target === e.target.getStage() && setSel(null)}
            onTouchStart={(e) => e.target === e.target.getStage() && setSel(null)}
          >
            <Layer>
              <Rect x={0} y={0} width={format.w} height={format.h} fill={bg} onClick={() => setSel(null)} onTap={() => setSel(null)} />
              {els.map((el) => {
                switch (el.type) {
                  case "text":
                    return <Text key={el.id} {...el} {...common(el)} fontFamily="Manrope, Inter, sans-serif" />;
                  case "rect":
                    return <Rect key={el.id} {...el} {...common(el)} />;
                  case "circle":
                    return <Circle key={el.id} {...el} {...common(el)} />;
                  case "star":
                    return <Star key={el.id} {...el} numPoints={5} innerRadius={el.radius / 2.2} outerRadius={el.radius} {...common(el)} />;
                  case "image":
                    return <UrlImage key={el.id} el={el} {...common(el)} />;
                }
              })}
              <Transformer ref={tr} rotateEnabled keepRatio={false} borderStroke="#D4AF37" anchorStroke="#D4AF37" anchorFill="#fff" />
            </Layer>
          </Stage>
        </div>
      </div>

      {/* Свойства */}
      <div className="space-y-4 rounded-3xl bg-white p-5">
        <h2 className="font-bold">Свойства</h2>
        {!selected && <p className="text-sm text-black/50">Нажмите на элемент на макете, чтобы изменить его.</p>}
        {selected && (
          <>
            {selected.type === "text" && (
              <>
                <Field label="Текст">
                  <textarea rows={3} className={inputClass} value={selected.text} onChange={(e) => update(selected.id, { text: e.target.value })} />
                </Field>
                <Field label={`Размер: ${selected.fontSize}`}>
                  <input type="range" min={10} max={160} value={selected.fontSize} onChange={(e) => update(selected.id, { fontSize: +e.target.value })} className="w-full accent-[#D4AF37]" />
                </Field>
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={selected.fontStyle === "bold"} onChange={(e) => update(selected.id, { fontStyle: e.target.checked ? "bold" : "normal" })} className="accent-[#D4AF37]" />
                  Жирный
                </label>
              </>
            )}
            {selected.type !== "image" && (
              <Field label="Цвет">
                <div className="flex gap-2">
                  {["#D4AF37", "#F5D77A", "#111111", "#242424", "#FFFFFF"].map((c) => (
                    <button key={c} type="button" aria-label={`Цвет ${c}`} onClick={() => update(selected.id, { fill: c })} className="size-8 rounded-full border border-black/10" style={{ background: c }} />
                  ))}
                  <input type="color" value={selected.fill} onChange={(e) => update(selected.id, { fill: e.target.value })} className="size-8 cursor-pointer rounded-full" aria-label="Свой цвет" />
                </div>
              </Field>
            )}
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" onClick={() => move(1)} aria-label="Выше"><ArrowUp className="size-4" /></Button>
              <Button variant="ghost" size="sm" onClick={() => move(-1)} aria-label="Ниже"><ArrowDown className="size-4" /></Button>
              <Button variant="ghost" size="sm" className="text-red-600" onClick={() => { setEls((l) => l.filter((e) => e.id !== selected.id)); setSel(null); }}>
                <Trash2 className="size-4" /> Удалить
              </Button>
            </div>
          </>
        )}
        <div className="space-y-2 border-t border-black/5 pt-4">
          <Button className="w-full" onClick={toOrder}><Send className="size-4" /> Заказать печать</Button>
          <Button variant="dark" className="w-full" onClick={download}><Download className="size-4" /> Скачать PNG</Button>
        </div>
      </div>
    </div>
  );
}

function Tool({ icon: Icon, label, onClick }: { icon: typeof Type; label: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="flex flex-col items-center gap-1.5 rounded-2xl border border-black/10 p-3 text-xs font-semibold transition hover:border-gold hover:bg-gold/10">
      <Icon className="size-5 text-gold" />
      {label}
    </button>
  );
}
