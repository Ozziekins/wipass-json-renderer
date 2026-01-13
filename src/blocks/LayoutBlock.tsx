import type { BlockProps } from "@/renderer/registry";
import { RenderNode } from "@/renderer/RenderNode";

export function LayoutBlock({ layout, data }: BlockProps) {
  const children: string[] = data?.children ?? [];

  return (
    <div className="p-4">
      <div className="flex flex-col gap-4">
        {children.map((childId) => (
          <RenderNode key={childId} layout={layout} nodeId={childId} />
        ))}
      </div>
    </div>
  );
}
