
"use client";

import { useEffect, useState } from "react";

import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  MarkerType,
  useNodesState,
  useEdgesState,
  type Node,
  type Edge,
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";

import {
  getGraphData,
  type Entity,
  type Relation,
} from "@/services/graph.service";

type GraphNodeData = {
  label: string;
  entity: Entity;
};

export default function GraphPage() {
  const [nodes, setNodes, onNodesChange] =
    useNodesState<Node<GraphNodeData>>([]);

  const [edges, setEdges, onEdgesChange] =
    useEdgesState<Edge>([]);

  const [entities, setEntities] = useState<Entity[]>([]);
  const [relations, setRelations] = useState<Relation[]>([]);
  const [selectedEntity, setSelectedEntity] =
    useState<Entity | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadGraph() {
      try {
        setLoading(true);
        setError(null);

        const data = await getGraphData();

        setEntities(data.entities);
        setRelations(data.relations);

        const entityIds = new Set(
          data.entities.map((entity) => entity.id),
        );

        // Positionnement circulaire des entités
        const radius = Math.max(220, data.entities.length * 45);

        const graphNodes: Node<GraphNodeData>[] =
          data.entities.map((entity, index) => {
            const angle =
              (2 * Math.PI * index) /
                Math.max(data.entities.length, 1) -
              Math.PI / 2;

            return {
              id: String(entity.id),

              position: {
                x: 420 + radius * Math.cos(angle),
                y: 300 + radius * Math.sin(angle),
              },

              data: {
                label: entity.name,
                entity,
              },

              style: {
                width: 190,
                padding: "18px",
                borderRadius: "16px",
                background: "#211526",
                color: "#ffffff",
                border: "1px solid #ec4899",
                boxShadow: "0 0 22px rgba(236, 72, 153, 0.25)",
                fontWeight: 600,
                textAlign: "center",
              },
            };
          });

        const graphEdges: Edge[] =
          data.relations
            .filter(
              (relation) =>
                entityIds.has(relation.source_entity_id) &&
                entityIds.has(relation.target_entity_id),
            )
            .map((relation) => ({
              id: String(relation.id),

              source: String(relation.source_entity_id),
              target: String(relation.target_entity_id),

              type: "smoothstep",
              animated: true,

              label: relation.relation_type,

              markerEnd: {
                type: MarkerType.ArrowClosed,
                color: "#f472b6",
              },

              style: {
                stroke: "#ec4899",
                strokeWidth: 2,
              },

              labelStyle: {
                fill: "#fbcfe8",
                fontSize: 12,
                fontWeight: 600,
              },

              labelBgStyle: {
                fill: "#211526",
                fillOpacity: 0.95,
              },

              labelBgPadding: [6, 4] as [number, number],
            }));

        setNodes(graphNodes);
        setEdges(graphEdges);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Impossible de charger le graphe.",
        );
      } finally {
        setLoading(false);
      }
    }

    loadGraph();
  }, [setNodes, setEdges]);

  if (loading) {
    return (
      <main className="flex min-h-[80vh] items-center justify-center bg-[#0d0a12]">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-2 border-pink-500 border-t-transparent" />
          <p className="text-pink-200">
            Chargement du Knowledge Graph...
          </p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="flex min-h-[80vh] items-center justify-center bg-[#0d0a12] px-6">
        <div className="rounded-2xl border border-red-500/30 bg-red-950/20 p-8 text-center">
          <h1 className="mb-3 text-xl font-bold text-red-300">
            Erreur de chargement
          </h1>
          <p className="text-sm text-red-200">{error}</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-[calc(100vh-72px)] bg-[#0d0a12] p-5 text-white md:p-8">

      {/* En-tête */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-pink-400">
            Knowledge Atlas
          </p>

          <h1 className="text-3xl font-bold tracking-tight">
            Knowledge <span className="text-pink-400">Graph</span>
          </h1>

          <p className="mt-2 text-sm text-zinc-400">
            Explorez les connexions entre vos connaissances.
          </p>
        </div>

        <div className="flex gap-3">
          <div className="rounded-xl border border-pink-500/20 bg-pink-500/5 px-4 py-3">
            <p className="text-2xl font-bold text-pink-400">
              {entities.length}
            </p>
            <p className="text-xs text-zinc-400">Entités</p>
          </div>

          <div className="rounded-xl border border-fuchsia-500/20 bg-fuchsia-500/5 px-4 py-3">
            <p className="text-2xl font-bold text-fuchsia-400">
              {relations.length}
            </p>
            <p className="text-xs text-zinc-400">Relations</p>
          </div>
        </div>
      </div>

      {/* Zone du graphe */}
      <div className="relative h-[65vh] min-h-[480px] overflow-hidden rounded-2xl border border-pink-500/20 bg-[#110d18] shadow-[0_0_40px_rgba(236,72,153,0.06)]">

        {entities.length === 0 ? (
          <div className="flex h-full items-center justify-center text-zinc-400">
            Aucune entité à afficher.
          </div>
        ) : (
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onNodeClick={(_, node) =>
              setSelectedEntity(node.data.entity)
            }
            nodesDraggable
            nodesConnectable={false}
            elementsSelectable
            fitView
            fitViewOptions={{ padding: 0.3 }}
            minZoom={0.2}
            maxZoom={2}
            proOptions={{ hideAttribution: true }}
          >
            <Background
              color="#493044"
              gap={28}
              size={1}
            />

            <Controls
              className="knowledge-graph-controls"
              showInteractive={false}
            />

            <MiniMap
              className="knowledge-graph-minimap"
              nodeColor="#ec4899"
              maskColor="rgba(13, 10, 18, 0.75)"
            />
          </ReactFlow>
        )}

        {/* Légende */}
        <div className="absolute bottom-4 left-4 z-10 rounded-xl border border-pink-500/20 bg-[#1a1220]/90 px-4 py-3 backdrop-blur">
          <div className="flex items-center gap-2 text-xs text-zinc-300">
            <span className="h-2.5 w-2.5 rounded-full bg-pink-500 shadow-[0_0_10px_#ec4899]" />
            Entité
          </div>

          <div className="mt-2 flex items-center gap-2 text-xs text-zinc-300">
            <span className="h-0.5 w-5 bg-pink-400" />
            Relation
          </div>
        </div>
      </div>

      {/* Détails de l'entité sélectionnée */}
      {selectedEntity && (
        <div className="mt-5 rounded-2xl border border-pink-500/30 bg-[#1a1220] p-6 shadow-[0_0_25px_rgba(236,72,153,0.08)]">

          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-pink-400">
                Entité sélectionnée
              </p>

              <h2 className="mt-2 text-2xl font-bold">
                {selectedEntity.name}
              </h2>

              <p className="mt-1 text-sm text-pink-300">
                {selectedEntity.type_name}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSelectedEntity(null)}
              className="rounded-lg border border-zinc-700 px-3 py-2 text-sm text-zinc-300 transition hover:border-pink-500 hover:text-pink-300"
            >
              Fermer
            </button>
          </div>

          <p className="mt-4 text-sm leading-6 text-zinc-300">
            {selectedEntity.description ||
              "Aucune description disponible."}
          </p>

          <p className="mt-4 text-xs text-zinc-500">
            Identifiant : {selectedEntity.id}
          </p>
        </div>
      )}
    </main>
  );
}
