import type { OrderValues } from "./order-schema";
import { getSupabase } from "./supabase";
import { basePath } from "./utils";

export type SubmitResult = { ok: boolean; channel: "supabase" | "netlify" | "none"; id?: string };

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

  const body = new FormData();
  body.append("form-name", "order");
  Object.entries(values).forEach(([k, v]) => body.append(k, String(v ?? "")));
  if (file) body.append("file", file);
  const res = await fetch(`${basePath}/__forms.html`, { method: "POST", body });
  if (!res.ok) return { ok: false, channel: "none" };
  return { ok: true, channel: "netlify" };
}
