import { useEffect, useCallback } from "react";
import {
  Background,
  ReactFlow,
  Controls,
  useReactFlow,
  applyNodeChanges,
  applyEdgeChanges,
  type NodeChange,
  type EdgeChange,
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";
import { useDemoStore } from "./store/useDemoStore";
import RootNode from "./Nodes/RootNode";
import CustomNode from "./Nodes/CustomNode";

const nodeTypes = {
  rootNode: RootNode,
  customNode: CustomNode,
};

function LayoutFlow() {
  const nodes = useDemoStore((s) => s.nodes);
  const edges = useDemoStore((s) => s.edges);
  const setNodes = useDemoStore((s) => s.setNodes);
  const setEdges = useDemoStore((s) => s.setEdges);
  const onConnect = useDemoStore((s) => s.onConnect);
  const layout = useDemoStore((s) => s.layout);

  const { fitView } = useReactFlow();

  const onNodesChange = useCallback(
    (changes: NodeChange[]) => {
      setNodes(applyNodeChanges(changes, nodes));
    },
    [nodes, setNodes],
  );

  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) => {
      setEdges(applyEdgeChanges(changes, edges));
    },
    [edges, setEdges],
  );

  // Calculate the initial layout on mount.
  useEffect(() => {
    (async () => {
      await layout("DOWN");
      fitView();
    })();
  }, []);

  return (
    <ReactFlow
      nodeTypes={nodeTypes}
      nodes={nodes}
      edges={edges}
      onConnect={onConnect}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      fitView
    >
      <Background />
      <Controls />
    </ReactFlow>
  );
}

export default function App() {
  return (
    <div style={{ height: "100vh", width: "100vw" }}>
      <LayoutFlow />
    </div>
  );
}
