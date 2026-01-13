export type NodeId = string;

export type LayoutPayload = Record<string, any> & {
  root: LayoutNode;
  register?: LayoutNode;
};

export type BaseNode = {
  type: string;
  data?: Record<string, any>;
};

export type LayoutNode = BaseNode & {
  type: "Layout";
  data: {
    children: NodeId[];
    global?: Record<string, any>;
    cssVars?: Record<string, string>;
    meta?: Record<string, any>;
  };
};

export type RenderNodeProps = {
  layout: LayoutPayload;
  nodeId: NodeId;
};
