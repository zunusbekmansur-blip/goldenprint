import type { Metadata } from "next";
import { AdminPanel } from "@/components/admin-panel";

export const metadata: Metadata = { title: "Админ-панель", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <section className="min-h-[70vh] bg-paper py-10">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <h1 className="mb-6 text-2xl font-extrabold">Заказы GoldenPrint</h1>
        <AdminPanel />
      </div>
    </section>
  );
}
