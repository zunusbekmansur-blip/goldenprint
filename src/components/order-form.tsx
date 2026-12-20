"use client";

import Link from "next/link";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, FileUp, MessageCircle } from "lucide-react";
import { orderSchema, type OrderValues } from "@/lib/order-schema";
import { submitOrder } from "@/lib/orders";
import { services } from "@/lib/services";
import { site, whatsappLink } from "@/lib/site";
import { Button, ButtonLink } from "./ui/button";
import { Field, inputClass } from "./ui/field";

function dataUrlToFile(url: string, name: string) {
  const [meta, b64] = url.split(",");
  const mime = meta.match(/:(.*?);/)?.[1] || "image/png";
  const bin = atob(b64);
  const arr = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
  return new File([arr], name, { type: mime });
}

export function OrderForm() {
  const params = useSearchParams();
  const fromEditor = params.get("fromEditor") === "1";
  const [preview, setPreview] = useState<string | null>(() =>
    fromEditor && typeof window !== "undefined" ? sessionStorage.getItem("gp-design") : null,
  );
  const [file, setFile] = useState<File | null>(() => (preview ? dataUrlToFile(preview, "maket-konstruktor.png") : null));
  const [done, setDone] = useState<null | { id?: string; text: string }>(null);
  const [error, setError] = useState<string | null>(null);
  const [fallback, setFallback] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<OrderValues>({
    resolver: zodResolver(orderSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      company: "",
      service: params.get("service") || "",
      quantity: params.get("quantity") || "",
      details: params.get("details") || "",
      estimate: params.get("estimate") || "",
      delivery: "pickup",
      website: "",
    },
  });


  const estimate = params.get("estimate");

  async function onSubmit(v: OrderValues) {
    setError(null);
    const text = `Заказ GoldenPrint\nИмя: ${v.name}\nТелефон: ${v.phone}\nУслуга: ${v.service}\nТираж: ${v.quantity || "-"}\nДетали: ${v.details || "-"}\nОценка: ${v.estimate || "-"}`;
    try {
      const r = await submitOrder(v, file);
      if (!r.ok) throw new Error("Не удалось отправить заявку через сайт.");
      sessionStorage.removeItem("gp-design");
      setDone({ id: r.id, text });
    } catch (e) {
      setError((e as Error).message || "Ошибка отправки");
      setFallback(text);
    }
  }

  if (done)
    return (
      <div className="rounded-3xl bg-white p-10 text-center">
        <CheckCircle2 className="mx-auto size-16 text-gold" />
        <h2 className="mt-4 text-2xl font-extrabold">Заявка принята!</h2>
        {done.id && <p className="mt-1 text-sm text-black/50">Номер заказа: {done.id.slice(0, 8).toUpperCase()}</p>}
        <p className="mx-auto mt-3 max-w-md text-black/60">Менеджер свяжется с вами в течение 15 минут в рабочее время. Хотите быстрее — напишите в WhatsApp.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <ButtonLink href={whatsappLink(done.text)} target="_blank" rel="noopener noreferrer" variant="dark"><MessageCircle className="size-4" />Написать в WhatsApp</ButtonLink>
          <ButtonLink href="/">На главную</ButtonLink>
        </div>
      </div>
    );

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-8 lg:grid-cols-[1fr_340px]" noValidate>
      <div className="grid gap-5 rounded-3xl bg-white p-6 sm:grid-cols-2 md:p-8">
        <Field label="Имя *" error={errors.name?.message}>
          <input {...register("name")} className={inputClass} autoComplete="name" />
        </Field>
        <Field label="Телефон *" error={errors.phone?.message}>
          <input {...register("phone")} type="tel" placeholder="+7 700 000 00 00" className={inputClass} autoComplete="tel" />
        </Field>
        <Field label="E-mail" error={errors.email?.message}>
          <input {...register("email")} type="email" className={inputClass} autoComplete="email" />
        </Field>
        <Field label="Компания (для юрлиц)">
          <input {...register("company")} className={inputClass} autoComplete="organization" />
        </Field>
        <Field label="Услуга *" error={errors.service?.message}>
          <input {...register("service")} list="services" className={inputClass} placeholder="Например, визитки" />
          <datalist id="services">
            {services.map((s) => <option key={s.slug} value={s.title} />)}
          </datalist>
        </Field>
        <Field label="Тираж">
          <input {...register("quantity")} className={inputClass} placeholder="Например, 500 шт" />
        </Field>
        <Field label="Комментарий к заказу" className="sm:col-span-2">
          <textarea {...register("details")} rows={4} className={inputClass} placeholder="Размер, материал, сроки, пожелания" />
        </Field>
        <Field label="Получение" className="sm:col-span-2">
          <div className="flex flex-wrap gap-3">
            <label className="flex items-center gap-2 rounded-full border border-black/10 px-4 py-2 text-sm"><input type="radio" value="pickup" {...register("delivery")} className="accent-[#D4AF37]" />Самовывоз</label>
            <label className="flex items-center gap-2 rounded-full border border-black/10 px-4 py-2 text-sm"><input type="radio" value="delivery" {...register("delivery")} className="accent-[#D4AF37]" />Доставка</label>
          </div>
        </Field>
        <input type="hidden" {...register("estimate")} />
        <input {...register("website")} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <label className="flex items-start gap-2 text-sm sm:col-span-2">
          <input type="checkbox" {...register("consent")} className="mt-1 accent-[#D4AF37]" />
          <span>Согласен(-на) на обработку персональных данных согласно <Link href="/privacy/" className="text-gold underline">политике конфиденциальности</Link></span>
        </label>
        {errors.consent && <p className="-mt-3 text-xs text-red-600 sm:col-span-2">{errors.consent.message}</p>}
      </div>

      <aside className="h-fit space-y-5 rounded-3xl bg-ink p-6 text-white lg:sticky lg:top-24">
        <div>
          <h2 className="font-bold">Макет</h2>
          <label className="mt-3 flex cursor-pointer flex-col items-center gap-2 rounded-2xl border border-dashed border-white/25 p-6 text-center text-sm text-white/70 hover:border-gold">
            <FileUp className="size-8 text-gold" />
            {file ? file.name : "Загрузить файл (PDF, AI, CDR, PNG, JPG до 8 МБ)"}
            <input
              type="file"
              className="hidden"
              accept=".pdf,.ai,.cdr,.psd,.eps,.svg,.png,.jpg,.jpeg,.tif,.tiff"
              onChange={(e) => {
                setFile(e.target.files?.[0] ?? null);
                setPreview(null);
              }}
            />
          </label>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {preview && <img src={preview} alt="Макет из конструктора" className="mt-3 rounded-xl" />}
        </div>
        {estimate && (
          <div className="rounded-2xl bg-white/5 p-4">
            <p className="text-xs text-white/50">Оценка калькулятора</p>
            <p className="text-2xl font-extrabold text-gold">{estimate}</p>
          </div>
        )}
        {error && (
          <div className="space-y-2 rounded-xl bg-red-500/15 p-3 text-sm text-red-200">
            <p>{error} Отправьте заказ одним нажатием:</p>
            {fallback && (
              <div className="grid gap-2">
                <a href={whatsappLink(fallback)} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#25D366] px-4 py-2 text-center font-semibold text-white">В WhatsApp</a>
                <a href={`mailto:${site.orderEmail}?subject=${encodeURIComponent("Заказ GoldenPrint")}&body=${encodeURIComponent(fallback)}`} className="rounded-full bg-white px-4 py-2 text-center font-semibold text-ink">На почту</a>
              </div>
            )}
          </div>
        )}
        <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? "Отправляем…" : "Отправить заказ"}
        </Button>
        <p className="text-center text-xs text-white/40">Оплата после подтверждения заказа менеджером</p>
      </aside>
    </form>
  );
}
