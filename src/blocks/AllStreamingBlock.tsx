import type { BlockProps } from "@/renderer/registry";

function prettyChannel(slug: string) {
  return slug
    .split("-")
    .map((s) => (s.length ? s[0].toUpperCase() + s.slice(1) : s))
    .join(" ");
}

export function AllStreamingBlock({ data }: BlockProps) {
  const channels: string[] = data?.channels ?? [];

  return (
    <div>
      <div className="grid grid-cols-3 gap-2">
        {channels.map((ch) => (
          <button
            key={ch}
            className="rounded-xl border border-white/10 bg-white/10 hover:bg-white/15 transition px-2 py-3 text-xs font-medium"
            type="button"
            onClick={() => {
              // Minimal behavior: demonstrate it’s interactive
              alert(`Selected: ${prettyChannel(ch)}`);
            }}
          >
            {prettyChannel(ch)}
          </button>
        ))}
      </div>
    </div>
  );
}
