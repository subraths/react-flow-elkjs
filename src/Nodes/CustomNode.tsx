// src/Nodes/CustomNode.tsx
import { Handle, Position, type NodeProps, type Node } from "@xyflow/react";
import { useDemoStore } from "../store/useDemoStore";

type CustomNodeData = {
  label?: string;
};

export default function CustomNode({
  id,
  data,
}: NodeProps<Node<CustomNodeData>>) {
  const addNode = useDemoStore.getState().addNode;
  const nodes = useDemoStore.getState().nodes;
  const edges = useDemoStore.getState().edges;

  const addFromNode = (fromId: string) => {
    const newNode = {
      sourceId: fromId,
      data: { label: "New node" },
      type: "customNode",
    };
    addNode(newNode);
    console.log(`new node added ${fromId}`);
    console.log(nodes);
    console.log("------");
    console.log(edges);
  };
  return (
    <div
      style={{
        padding: 10,
        borderRadius: 8,
        border: "1px solid #888",
        background: "#f9fafb",
        minWidth: 140,
      }}
    >
      <div style={{ fontWeight: 600 }}>Custom Node</div>
      <div style={{ fontSize: 12 }}>id: {id}</div>
      <div style={{ fontSize: 12 }}>{data?.label}</div>

      {/* Target handle on the left */}
      <Handle type="target" position={Position.Top} id="top" />

      {/* Source handle on the right */}
      <Handle
        type="source"
        position={Position.Bottom}
        id="bottom"
        onClick={() => addFromNode(id)}
      />
    </div>
  );
}
