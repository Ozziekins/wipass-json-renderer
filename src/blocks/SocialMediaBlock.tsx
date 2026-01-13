import type { BlockProps } from "@/renderer/registry";

function getHost(url: string) {
  try {
    return new URL(url).hostname.replace("www.", "");
  } catch {
    return url;
  }
}

export function SocialMediaBlock({ data }: BlockProps) {
  const items: string[] = data?.items ?? [];

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="text-xs text-white/60 mb-3">{data?.label ?? "Social Media"}</div>

      <div className="flex gap-2 flex-wrap">
        {items.map((url) => (
          <a
            key={url}
            href={url}
            target="_blank"
            rel="noreferrer"
            className="text-xs px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 transition border border-white/10"
          >
            {getHost(url)}
          </a>
        ))}
      </div>
    </div>
  );
}
