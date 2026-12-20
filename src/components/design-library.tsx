"use client";

import Link from "next/link";
import { useState } from "react";
import { Wand2 } from "lucide-react";
import { designCategories, designs } from "@/lib/content";
import { cn } from "@/lib/utils";
import { DesignPreview } from "./design-preview";

export function DesignLibrary() {
  const [cat, setCat] = useState("Все");
  const list = cat === "Все" ? designs : designs.filter((d) => d.category === cat);
  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2" role="tablist">
        {designCategories.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={cat === c}
            onClick={() => setCat(c)}
            className={cn("rounded-full px-4 py-2 text-sm font-semibold transition", cat === c ? "bg-ink text-white" : "bg-white hover:bg-gold/20")}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((d) => (
          <article key={d.id} className="group rounded-3xl bg-white p-4">
            <DesignPreview d={d} />
            <div className="mt-4 flex items-center justify-between gap-3 px-1">
              <div>
                <p className="text-xs font-semibold text-gold">{d.category}</p>
                <h3 className="font-bold">{d.title}</h3>
              </div>
              <Link href={`/konstruktor/?t=${d.id}`} className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white transition hover:bg-gold hover:text-ink">
                <Wand2 className="size-3.5" /> Редактировать
              </Link>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
