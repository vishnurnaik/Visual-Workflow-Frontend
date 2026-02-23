import { create } from "zustand";

export const useWorkflowStore = create((set, get) => ({
  nodes: [],
  selectedNode: null,

  addNode: (type) =>
    set((state) => ({
      nodes: [
        ...state.nodes,
        {
          id: Date.now(),
          type,
          label: `${type} Node`,
          x: 250,
          y: 150,
        },
      ],
    })),

  selectNode: (node) => set({ selectedNode: node }),

  updateNodePosition: (id, x, y) =>
    set({
      nodes: get().nodes.map((n) =>
        n.id === id ? { ...n, x, y } : n
      ),
    }),
}));