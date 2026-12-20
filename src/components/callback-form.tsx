"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { inputClass } from "./ui/field";
import { getSupabase } from "@/lib/supabase";
import { site } from "@/lib/site";
import { basePath } from "@/lib/utils";

export function CallbackForm() {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (fd.get("website")) return;
    const name = String(fd.get("name") || "").trim();
    const phone = String(fd.get("phone") || "").trim();
    if (name.length < 2 || phone.replace(/\D/g, "").length < 10) {
      setState("error");
      return;
    }
    setState("sending");
    try {
      const sb = getSupabase();
      if (sb) {
        const { error } = await sb.from("orders").insert({ name, phone, service: "Обратный звонок", delivery: "pickup" });
        if (error) throw error;
      } else if (window.location.hostname.endsWith("netlify.app")) {
        fd.set("form-name", "callback");
        const res = await fetch(`${basePath}/__forms.html`, {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams(fd as unknown as Record<string, string>).toString(),
        });
        if (!res.ok) throw new Error();
      } else {
        const res = await fetch(`https://formsubmit.co/ajax/${site.orderEmail}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ _subject: "GoldenPrint: обратный звонок", _template: "table", _captcha: "false", Имя: name, Телефон: phone }),
          signal: AbortSignal.timeout(15000),
        });
        if (!res.ok) throw new Error();
      }
      setState("ok");
    } catch {
      setState("error");
    }
  }

  if (state === "ok")
    return <p className="rounded-2xl bg-white/10 p-6 text-center text-lg font-semibold text-gold-light">Спасибо! Перезвоним в течение 15 минут в рабочее время.</p>;

  return (
    <form onSubmit={onSubmit} className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
      <input name="name" placeholder="Ваше имя" className={inputClass} autoComplete="name" required />
      <input name="phone" type="tel" placeholder="+7 700 000 00 00" className={inputClass} autoComplete="tel" required />
      <input name="website" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <Button type="submit" size="lg" disabled={state === "sending"}>
        {state === "sending" ? "Отправляем…" : "Перезвоните мне"}
      </Button>
      {state === "error" && (
        <p className="text-sm text-red-300 sm:col-span-3">Проверьте имя и телефон или напишите нам в WhatsApp.</p>
      )}
    </form>
  );
}
