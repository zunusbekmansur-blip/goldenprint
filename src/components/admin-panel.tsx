"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { Download, FileText, LogOut, RefreshCw } from "lucide-react";
import { getSupabase, supabaseEnabled } from "@/lib/supabase";
import { orderStatuses } from "@/lib/order-schema";
import { Button } from "./ui/button";
import { Field, inputClass } from "./ui/field";
import { cn } from "@/lib/utils";

type Order = {
  id: string;
  created_at: string;
  status: keyof typeof orderStatuses;
  name: string;
  phone: string;
  email: string | null;
  company: string | null;
  service: string;
  quantity: string | null;
  details: string | null;
  estimate: string | null;
  delivery: string;
  file_path: string | null;
  manager_note: string | null;
};

const statusColor: Record<string, string> = {
  new: "bg-gold/20 text-[#7a5f10]",
  in_progress: "bg-blue-100 text-blue-800",
  ready: "bg-green-100 text-green-800",
  done: "bg-black/5 text-black/60",
  cancelled: "bg-red-100 text-red-700",
};

export function AdminPanel() {
  const sb = getSupabase();
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(!sb);

  useEffect(() => {
    if (!sb) return;
    sb.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setReady(true);
    });
    const { data } = sb.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, [sb]);

  if (!supabaseEnabled)
    return (
      <div className="mx-auto max-w-2xl rounded-3xl bg-white p-8">
        <h2 className="text-xl font-bold">База данных ещё не подключена</h2>
        <p className="mt-3 text-sm text-black/70">
          Сейчас заявки с сайта приходят в Netlify Forms (раздел Forms в панели Netlify) и на e-mail владельца.
          Чтобы включить эту админ-панель, создайте бесплатный проект Supabase, выполните файл
          <code className="mx-1 rounded bg-paper px-1.5">supabase/schema.sql</code>
          и добавьте переменные <code className="rounded bg-paper px-1.5">NEXT_PUBLIC_SUPABASE_URL</code> и
          <code className="mx-1 rounded bg-paper px-1.5">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> в настройки хостинга. Подробно — в README.
        </p>
      </div>
    );
  if (!ready) return <div className="h-64 animate-pulse rounded-3xl bg-white" />;
  if (!session) return <Login />;
  return <Orders email={session.user.email ?? ""} />;
}

function Login() {
  const sb = getSupabase()!;
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setBusy(true);
    const { error } = await sb.auth.signInWithPassword({ email: String(fd.get("email")), password: String(fd.get("password")) });
    setBusy(false);
    if (error) setError("Неверный e-mail или пароль");
  }
  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-sm space-y-4 rounded-3xl bg-white p-8">
      <h2 className="text-xl font-bold">Вход для менеджеров</h2>
      <Field label="E-mail"><input name="email" type="email" required className={inputClass} autoComplete="username" /></Field>
      <Field label="Пароль"><input name="password" type="password" required className={inputClass} autoComplete="current-password" /></Field>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <Button type="submit" className="w-full" disabled={busy}>{busy ? "Входим…" : "Войти"}</Button>
    </form>
  );
}

function Orders({ email }: { email: string }) {
  const sb = getSupabase()!;
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState<string>("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    const { data, error } = await sb.from("orders").select("*").order("created_at", { ascending: false }).limit(500);
    setLoading(false);
    if (error) return setError(error.message);
    setError(null);
    setOrders((data as Order[]) ?? []);
  }, [sb]);

  useEffect(() => {
    const t = setTimeout(load, 0);
    return () => clearTimeout(t);
  }, [load]);

  async function setStatus(id: string, status: string) {
    setOrders((l) => l.map((o) => (o.id === id ? { ...o, status: status as Order["status"] } : o)));
    await sb.from("orders").update({ status }).eq("id", id);
  }

  async function openFile(path: string) {
    const { data } = await sb.storage.from("order-files").createSignedUrl(path, 600);
    if (data?.signedUrl) window.open(data.signedUrl, "_blank", "noopener");
  }

  function exportCsv() {
    const cols: (keyof Order)[] = ["created_at", "status", "name", "phone", "email", "company", "service", "quantity", "estimate", "delivery", "details"];
    const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""').replace(/^[=+\-@]/, "'$&")}"`;
    const csv = [cols.join(";"), ...orders.map((o) => cols.map((c) => esc(o[c])).join(";"))].join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["\uFEFF" + csv], { type: "text/csv" }));
    a.download = `orders-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  }

  const list = useMemo(() => (filter === "all" ? orders : orders.filter((o) => o.status === filter)), [orders, filter]);
  const counts = useMemo(() => Object.fromEntries(Object.keys(orderStatuses).map((k) => [k, orders.filter((o) => o.status === k).length])), [orders]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {[["all", "Все", orders.length] as const, ...Object.entries(orderStatuses).map(([k, v]) => [k, v, counts[k]] as const)].map(([k, l, n]) => (
            <button key={k} onClick={() => setFilter(k)} className={cn("rounded-full px-4 py-2 text-sm font-semibold", filter === k ? "bg-ink text-white" : "bg-white")}>
              {l} <span className="opacity-60">{n}</span>
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden text-sm text-black/50 md:inline">{email}</span>
          <Button variant="ghost" size="sm" onClick={() => { setLoading(true); load(); }}><RefreshCw className="size-4" /></Button>
          <Button variant="ghost" size="sm" onClick={exportCsv}><Download className="size-4" />CSV</Button>
          <Button variant="dark" size="sm" onClick={() => sb.auth.signOut()}><LogOut className="size-4" />Выйти</Button>
        </div>
      </div>
      {error && <p className="rounded-xl bg-red-50 p-4 text-sm text-red-700">Нет доступа к заказам: {error}. Проверьте, что ваш пользователь добавлен в таблицу admins.</p>}
      {loading ? (
        <div className="h-64 animate-pulse rounded-3xl bg-white" />
      ) : list.length === 0 ? (
        <p className="rounded-3xl bg-white p-10 text-center text-black/50">Заказов пока нет</p>
      ) : (
        <div className="grid gap-4">
          {list.map((o) => (
            <article key={o.id} className="grid gap-4 rounded-3xl bg-white p-5 md:grid-cols-[1fr_auto]">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-mono text-black/40">#{o.id.slice(0, 8).toUpperCase()}</span>
                  <span className="text-black/40">{new Date(o.created_at).toLocaleString("ru-RU")}</span>
                  <span className={cn("rounded-full px-2.5 py-0.5 font-semibold", statusColor[o.status])}>{orderStatuses[o.status]}</span>
                </div>
                <h3 className="mt-2 font-bold">{o.service}{o.quantity ? ` · ${o.quantity}` : ""}{o.estimate ? ` · ${o.estimate}` : ""}</h3>
                <p className="mt-1 text-sm">
                  {o.name}{o.company ? ` (${o.company})` : ""} · <a href={`tel:${o.phone}`} className="text-gold">{o.phone}</a>
                  {o.email && <> · <a href={`mailto:${o.email}`} className="text-gold">{o.email}</a></>}
                  {" · "}{o.delivery === "delivery" ? "Доставка" : "Самовывоз"}
                </p>
                {o.details && <p className="mt-2 whitespace-pre-wrap text-sm text-black/60">{o.details}</p>}
                {o.file_path && (
                  <button onClick={() => openFile(o.file_path!)} className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-gold hover:underline">
                    <FileText className="size-4" /> Открыть макет
                  </button>
                )}
              </div>
              <select value={o.status} onChange={(e) => setStatus(o.id, e.target.value)} className={cn(inputClass, "h-fit md:w-44")} aria-label="Статус заказа">
                {Object.entries(orderStatuses).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
