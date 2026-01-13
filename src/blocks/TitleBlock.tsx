import type { BlockProps } from "@/renderer/registry";

export function TitleBlock({ data }: BlockProps) {
  const level = (data?.level ?? "h2") as "h1" | "h2" | "h3";
  const text = data?.text ?? "";

  const className =
    level === "h1"
      ? "text-2xl font-semibold"
      : level === "h2"
      ? "text-lg font-semibold"
      : "text-base font-semibold";

  const style = data?.style ?? {};

  return (
    <div
      className="rounded-xl"
      style={{
        color: style.color,
        backgroundColor: style.backgroundColor,
        textAlign: style.textAlign
      }}
    >
      <div className={className + " px-2 py-2"} style={{ fontFamily: style.fontFamily }}>
        {text}
      </div>
    </div>
  );
}
