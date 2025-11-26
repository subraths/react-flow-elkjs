// src/Nodes/RootNode.tsx
import { Handle, Position, type NodeProps, type Node } from "@xyflow/react";
import { useDemoStore } from "../store/useDemoStore";

type RootNodeData = {
  label?: string;
};

export default function RootNode({ id, data }: NodeProps<Node<RootNodeData>>) {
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
        border: "2px solid #2563eb",
        background: "#eff6ff",
        minWidth: 160,
      }}
    >
      <div style={{ fontWeight: 700 }}>Root Node</div>
      <div style={{ fontSize: 12 }}>id: {id}</div>
      <div style={{ fontSize: 12 }}>{data?.label}</div>

      <Handle
        type="source"
        position={Position.Bottom}
        id="bottom"
        onClick={() => addFromNode(id)}
      />
    </div>
  );
}
