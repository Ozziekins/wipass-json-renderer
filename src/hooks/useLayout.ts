"use client";

import { useCallback, useEffect, useState } from "react";
import type { LayoutPayload } from "@/renderer/types";

export function useLayout(variant: "a" | "b") {
  const [data, setData] = useState<LayoutPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchLayout = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/layout?variant=${variant}`, { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = (await res.json()) as LayoutPayload;
      setData(json);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unknown error");
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [variant]);

  useEffect(() => {
    fetchLayout();
  }, [fetchLayout]);

  return { data, loading, error, refetch: fetchLayout };
}
