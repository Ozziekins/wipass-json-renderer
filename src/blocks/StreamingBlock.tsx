import type { BlockProps } from "@/renderer/registry";
import { RenderNode } from "@/renderer/RenderNode";

export function StreamingBlock({ data }: BlockProps) {
  // Streaming has an embedded "document" with its own root Layout + nodes (heading/main)
  const doc = data?.document;
  if (!doc?.root) return null;

  // Turn the embedded document into a layout-like payload:
  // nodes live under doc.{heading|main|root} keys
  const embeddedLayout = doc as any;

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="flex flex-col gap-3">
        <RenderNode layout={embeddedLayout} nodeId="heading" />
        <RenderNode layout={embeddedLayout} nodeId="main" />
      </div>
    </div>
  );
}
