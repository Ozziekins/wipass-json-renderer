import type { ComponentType } from "react";
import type { LayoutPayload, NodeId } from "./types";

export type BlockProps = {
  layout: LayoutPayload;
  nodeId: NodeId;
  data: any;
};

export type Registry = Record<string, ComponentType<BlockProps>>;
