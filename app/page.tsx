"use client";

import { useState } from "react";
import { useLayout } from "@/hooks/useLayout";
import { PageRenderer } from "@/renderer/PageRenderer";

export default function HomePage() {
  const [variant, setVariant] = useState<"a" | "b">("a");
  const { data, loading, error, refetch } = useLayout(variant);

  return (
    <main className="min-h-screen flex justify-center px-4 py-8">
      <div className="w-full max-w-sm">
        <header className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-sm font-semibold text-white/90">WiPass Test</h1>
            <p className="text-xs text-white/60">JSON-driven renderer</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              className="text-xs px-3 py-1 rounded-md bg-white/10 hover:bg-white/15"
              onClick={() => setVariant(v => (v === "a" ? "b" : "a"))}
              title="Toggle between two mocked JSON layouts"
            >
              Toggle JSON ({variant.toUpperCase()})
            </button>
            <button
              className="text-xs px-3 py-1 rounded-md bg-white/10 hover:bg-white/15"
              onClick={refetch}
              title="Refetch the same variant"
            >
              Refetch
            </button>
          </div>
        </header>

        <section className="rounded-2xl bg-white/5 border border-white/10 overflow-hidden">
          {loading && <div className="p-6 text-sm text-white/70">Loading layout…</div>}
          {error && <div className="p-6 text-sm text-red-300">Error: {error}</div>}
          {data && <PageRenderer layout={data} rootId="root" />}
        </section>

        <footer className="mt-4 text-[11px] text-white/50">
          Made by <span className="text-white/70">Ozioma Okonicha</span>
        </footer>
      </div>
    </main>
  );
}
