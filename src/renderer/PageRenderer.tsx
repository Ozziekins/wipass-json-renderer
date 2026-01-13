import { RenderNode } from "./RenderNode";
import type { LayoutPayload, NodeId } from "./types";
import { applyCssVars } from "./style";

export function PageRenderer({ layout, rootId }: { layout: LayoutPayload; rootId: NodeId }) {
  const root = layout[rootId];
  const cssVars = root?.data?.cssVars ?? {};

  return (
    <div
      className="w-full"
      style={{
        ...applyCssVars(cssVars),
        // reasonable defaults if provided:
        textAlign: (cssVars.textAlign as any) ?? "start"
      }}
    >
      <RenderNode layout={layout} nodeId={rootId} />
    </div>
  );
}
