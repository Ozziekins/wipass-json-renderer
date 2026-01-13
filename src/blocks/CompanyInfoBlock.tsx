import type { BlockProps } from "@/renderer/registry";

export function CompanyInfoBlock({ data }: BlockProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="text-xs text-white/60 mb-1">{data?.label ?? "Company Info"}</div>
      <div className="text-sm font-semibold">{data?.value ?? "-"}</div>
      <div className="text-xs text-white/50 mt-1">{data?.placeholder ?? ""}</div>
    </div>
  );
}
