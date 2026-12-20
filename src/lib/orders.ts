import type { OrderValues } from "./order-schema";
import { getSupabase } from "./supabase";
import { basePath } from "./utils";
import { site } from "./site";

export type SubmitResult = { ok: boolean; channel: "supabase" | "netlify" | "email" | "none"; id?: string };

const MAX_FILE = 8 * 1024 * 1024;

/**
 * Отправка заказа:
 * 1) если подключён Supabase — запись в таблицу orders + файл в Storage;
 * 2) иначе — Netlify Forms (заявки видны в панели Netlify и приходят на e-mail).
 */
export async function submitOrder(values: OrderValues, file?: File | null): Promise<SubmitResult> {
  if (file && file.size > MAX_FILE) throw new Error("Файл больше 8 МБ — отправьте его в WhatsApp");
  const sb = getSupabase();
  if (sb) {
    let file_path: string | null = null;
    if (file) {
      const safe = file.name.replace(/[^\w.-]+/g, "_").slice(-80);
      const path = `${new Date().toISOString().slice(0, 10)}/${crypto.randomUUID()}-${safe}`;
      const up = await sb.storage.from("order-files").upload(path, file);
      if (!up.error) file_path = path;
    }
    const { data, error } = await sb
      .from("orders")
      .insert({
        name: values.name,
        phone: values.phone,
        email: values.email || null,
        company: values.company || null,
        service: values.service,
        quantity: values.quantity || null,
        details: values.details || null,
        estimate: values.estimate || null,
        delivery: values.delivery,
        file_path,
      })
      .select("id")
      .single();
    if (error) throw new Error("Не удалось сохранить заказ. Попробуйте WhatsApp.");
    return { ok: true, channel: "supabase", id: data?.id };
  }

  // Письмо на почту владельца через FormSubmit.co (работает на любом хостинге)
  const mail = new FormData();
  mail.append("_subject", `Новый заказ GoldenPrint: ${values.service}`);
  mail.append("_template", "table");
  mail.append("_captcha", "false");
  if (values.email) mail.append("_replyto", values.email);
  const labels: Record<string, string> = {
    name: "Имя", phone: "Телефон", email: "E-mail", company: "Компания", service: "Услуга",
    quantity: "Тираж", details: "Комментарий", estimate: "Оценка калькулятора", delivery: "Получение",
  };
  Object.entries(labels).forEach(([k, l]) => {
    let v = String(values[k as keyof OrderValues] ?? "");
    if (k === "delivery") v = v === "delivery" ? "Доставка" : "Самовывоз";
    mail.append(l, v || "—");
  });
  if (file) mail.append("attachment", file);
  const mailOk = await fetch(`https://formsubmit.co/ajax/${site.orderEmail}`, {
    method: "POST",
    headers: { Accept: "application/json" },
    body: mail,
  })
    .then((r) => r.ok)
    .catch(() => false);

  // Дополнительно — Netlify Forms (если сайт размещён на Netlify)
  let netlifyOk = false;
  if (typeof window !== "undefined" && window.location.hostname.endsWith("netlify.app")) {
    const body = new FormData();
    body.append("form-name", "order");
    Object.entries(values).forEach(([k, v]) => body.append(k, String(v ?? "")));
    if (file) body.append("file", file);
    netlifyOk = await fetch(`${basePath}/__forms.html`, { method: "POST", body })
      .then((r) => r.ok)
      .catch(() => false);
  }
  if (!mailOk && !netlifyOk) return { ok: false, channel: "none" };
  return { ok: true, channel: netlifyOk ? "netlify" : "email" };
}
