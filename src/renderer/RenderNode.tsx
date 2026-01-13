import { registry } from "./registryImpl";
import type { LayoutPayload, NodeId } from "./types";

export function RenderNode({ layout, nodeId }: { layout: LayoutPayload; nodeId: NodeId }) {
  const node = layout[nodeId];
  if (!node) {
    return (
      <div className="p-3 text-xs text-red-300">
        Missing node: <span className="font-mono">{nodeId}</span>
      </div>
    );
  }

  const Component = registry[node.type];
  if (!Component) {
    return (
      <div className="p-3 text-xs text-yellow-200">
        Unknown block type: <span className="font-mono">{node.type}</span>
      </div>
    );
  }

  return <Component layout={layout} nodeId={nodeId} data={node.data ?? {}} />;
}
