import type { BlockProps } from "@/renderer/registry";
import { paddingToStyle } from "@/renderer/style";

export function CardBlock({ data }: BlockProps) {
  const style = data?.style ?? {};
  const text = data?.text ?? "";
  const url = data?.url;

  return (
    <a
      href={url ? (url.startsWith("http") ? url : `https://${url}`) : "#"}
      target={url ? "_blank" : undefined}
      rel="noreferrer"
      className="block rounded-2xl border border-white/10 overflow-hidden hover:border-white/20 transition"
      style={{
        backgroundColor: style.backgroundColor,
        color: style.color
      }}
    >
      <div
        className="text-center font-semibold"
        style={{
          ...paddingToStyle(style.padding),
          fontFamily: style.fontFamily,
          textAlign: style.textAlign
        }}
      >
        {text}
      </div>
    </a>
  );
}
