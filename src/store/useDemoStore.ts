import { create } from "zustand";
import { produce } from "immer";
import type { ElkExtendedEdge, ElkNode, LayoutOptions } from "elkjs";
import ELK from "elkjs/lib/elk.bundled.js";

import {
  addEdge,
  type Connection,
  type Edge,
  type Node,
} from "@xyflow/react";

const elk = new ELK();

const elkOptions: LayoutOptions = {
  "elk.direction": "DOWN",
  "elk.algorithm": "layered",
  "elk.spacing.nodeNode": "80",
  "elk.layered.spacing.nodeNodeBetweenLayers": "100",
  'elk.layered.nodePlacement.strategy': 'NETWORK_SIMPLEX',
  "elk.layered.considerModelOrder.strategy": "NODES_AND_EDGES",
  "elk.layered.considerModelOrder.nodeOrder": "NODES"
};

type FlowState = {
  nodes: Node[];
  edges: Edge[];

  // actions
  setNodes: (nodes: Node[]) => void;
  setEdges: (edges: Edge[]) => void;
  addNode: (params: {
    sourceId: string;
    data?: Node["data"];
    type?: Node["type"];
  }) => void;
  onConnect: (connection: Connection) => void;
  layout: (direction?: "DOWN" | "RIGHT") => Promise<void>;
};

const initialNodes = [
  { id: '1',
    type: 'rootNode',
    data: { label: 'input' },
    position: { x: 0, y: 0 }
  },
]


export const useDemoStore = create<FlowState>((set, get) => ({
  nodes: initialNodes,
  edges: [],

  setNodes: (nodes) =>
    set(
      produce<FlowState>((state) => {
        state.nodes = nodes;
      }),
    ),

  setEdges: (edges) =>
    set(
      produce<FlowState>((state) => {
        state.edges = edges;
      }),
    ),

  onConnect: (connection) =>
    set(
      produce<FlowState>((state) => {
        state.edges = addEdge(connection, state.edges);
      }),
    ),

  layout: async () => {
    const { nodes, edges } = get();


    const graph: ElkNode = {
      id: "root",
      layoutOptions: elkOptions,
      children: nodes.map((node) => ({
        id: node.id,
        width: 150,
        height: 50,
      })),
      edges: edges.map(
        (e) =>
          ({
            id: e.id,
            sources: [e.source],
            targets: [e.target],
          }) as ElkExtendedEdge,
      ),
    };

    const layoutedGraph = await elk.layout(graph);

    const posById = new Map<string, { x: number; y: number }>();
    layoutedGraph.children?.forEach((n) => {
      if (n.id != null && n.x != null && n.y != null) {
        posById.set(n.id, { x: n.x, y: n.y });
      }
    });

    const layoutedNodes: Node[] = nodes.map((n) => {
      const pos = posById.get(n.id) ?? { x: n.position.x, y: n.position.y };
      return {
        ...n,
        position: pos,
      };
    });

    set(
      produce<FlowState>((state) => {
        state.nodes = layoutedNodes;
      }),
    );
  },

  addNode: async ({ sourceId, data, type }) => {
    set(
      produce<FlowState>((state) => {
        const newId = `n${state.nodes.length + 1}`;

        const position = { x: 0, y: 0 };

        const newNode: Node = {
          id: newId,
          data: data ?? {},
          type: type ?? "customNode",
          position,
        };

        state.nodes.push(newNode);

        state.edges.push({
          id: `e-${sourceId}-${newId}`,
          source: sourceId,
          target: newId,
          type: "smoothstep"
        });
      }),
    );

    await get().layout();
  },
}));
