"use client";

import dynamic from "next/dynamic";

const Editor = dynamic(() => import("./editor"), {
  ssr: false,
  loading: () => <div className="h-[520px] animate-pulse rounded-3xl bg-white" />,
});

export function EditorLoader() {
  return <Editor />;
}
