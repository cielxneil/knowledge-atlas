
"use client";

import { useCallback, useEffect, useState } from "react";

import { getEntities } from "@/services/entity.service";

import {
  createRelation,
  deleteRelation,
  getRelations,
} from "@/services/relation.service";

import type { Entity } from "@/types/entity";
import type { Relation } from "@/services/graph.service";

export default function RelationsPage() {
  const [entities, setEntities] = useState<Entity[]>([]);
  const [relations, setRelations] = useState<Relation[]>([]);

  const [sourceId, setSourceId] = useState("");
  const [targetId, setTargetId] = useState("");
  const [relationType, setRelationType] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const busy = saving || deletingId !== null;

  // Chargement des entités et des relations
  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const [entitiesData, relationsData] = await Promise.all([
        getEntities(),
        getRelations(),
      ]);

      setEntities(entitiesData);
      setRelations(relationsData);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Impossible de charger les relations.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  // Changement de l'entité source
  function handleSourceChange(value: string) {
    setSourceId(value);

    // Empêcher une relation entre une entité et elle-même
    if (value === targetId) {
      setTargetId("");
    }

    setError(null);
    setSuccess(null);
  }

  // Création d'une relation
  async function handleCreate(
    event: React.FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    setError(null);
    setSuccess(null);

    if (busy) return;

    const source = Number(sourceId);
    const target = Number(targetId);
    const normalizedType = relationType.trim();

    if (!sourceId || !targetId || !normalizedType) {
      setError("Tous les champs sont obligatoires.");
      return;
    }

    if (
      !Number.isSafeInteger(source) ||
      !Number.isSafeInteger(target) ||
      source <= 0 ||
      target <= 0
    ) {
      setError("Les identifiants des entités sont invalides.");
      return;
    }

    if (source === target) {
      setError("Une entité ne peut pas être liée à elle-même.");
      return;
    }

    try {
      setSaving(true);

      await createRelation({
        source_entity_id: source,
        target_entity_id: target,
        relation_type: normalizedType,
        metadata: {},
      });

      setSourceId("");
      setTargetId("");
      setRelationType("");

      setSuccess("Relation créée avec succès.");

      await loadData();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Erreur lors de la création de la relation.",
      );
    } finally {
      setSaving(false);
    }
  }

  // Suppression d'une relation
  async function handleDelete(id: number) {
    if (busy) return;

    const confirmed = window.confirm(
      "Voulez-vous vraiment supprimer cette relation ?",
    );

    if (!confirmed) return;

    setError(null);
    setSuccess(null);

    try {
      setDeletingId(id);

      await deleteRelation(id);

      setSuccess("Relation supprimée avec succès.");

      await loadData();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Erreur lors de la suppression.",
      );
    } finally {
      setDeletingId(null);
    }
  }

  // Actualisation manuelle
  async function handleRefresh() {
    if (busy) return;

    setSuccess(null);
    await loadData();
  }

  // Ne pas proposer l'entité source comme cible
  const availableTargets = entities.filter(
    (entity) => String(entity.id) !== sourceId,
  );

  return (
    <main className="min-h-screen bg-[#0d0a12] p-5 text-white md:p-8">
      <div className="mx-auto max-w-6xl">

        {/* HEADER */}

        <div className="mb-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-pink-400">
            Knowledge Atlas
          </p>

          <h1 className="text-3xl font-bold">
            Gestion des <span className="text-pink-400">relations</span>
          </h1>

          <p className="mt-2 text-sm text-zinc-400">
            Créez et gérez les connexions entre vos entités.
          </p>
        </div>

        {/* STATISTICS */}

        <div className="mb-8 grid grid-cols-2 gap-4">
          <div className="rounded-xl border border-pink-500/20 bg-pink-500/5 p-5">
            <p className="text-3xl font-bold text-pink-400">
              {entities.length}
            </p>
            <p className="text-sm text-zinc-400">
              Entités disponibles
            </p>
          </div>

          <div className="rounded-xl border border-fuchsia-500/20 bg-fuchsia-500/5 p-5">
            <p className="text-3xl font-bold text-fuchsia-400">
              {relations.length}
            </p>
            <p className="text-sm text-zinc-400">
              Relations existantes
            </p>
          </div>
        </div>

        {/* MESSAGES */}

        {error && (
          <div
            role="alert"
            className="mb-5 rounded-xl border border-red-500/30 bg-red-950/30 p-4 text-sm text-red-300"
          >
            {error}
          </div>
        )}

        {success && (
          <div
            role="status"
            className="mb-5 rounded-xl border border-green-500/30 bg-green-950/20 p-4 text-sm text-green-300"
          >
            {success}
          </div>
        )}

        {/* CREATE RELATION */}

        <section className="mb-8 rounded-2xl border border-pink-500/20 bg-[#1a1220] p-6">
          <h2 className="mb-5 text-xl font-bold">
            Créer une relation
          </h2>

          <form onSubmit={handleCreate} className="space-y-5">

            <div className="grid gap-5 md:grid-cols-2">

              {/* SOURCE */}

              <div>
                <label
                  htmlFor="source"
                  className="mb-2 block text-sm text-zinc-300"
                >
                  Entité source
                </label>

                <select
                  id="source"
                  value={sourceId}
                  onChange={(e) => handleSourceChange(e.target.value)}
                  required
                  disabled={loading || busy || entities.length === 0}
                  className="w-full rounded-xl border border-zinc-700 bg-[#110d18] p-3 text-white outline-none focus:border-pink-500 disabled:opacity-50"
                >
                  <option value="">
                    Choisir une entité
                  </option>

                  {entities.map((entity) => (
                    <option key={entity.id} value={entity.id}>
                      {entity.name} (ID : {entity.id})
                    </option>
                  ))}
                </select>
              </div>

              {/* TARGET */}

              <div>
                <label
                  htmlFor="target"
                  className="mb-2 block text-sm text-zinc-300"
                >
                  Entité cible
                </label>

                <select
                  id="target"
                  value={targetId}
                  onChange={(e) => {
                    setTargetId(e.target.value);
                    setError(null);
                    setSuccess(null);
                  }}
                  required
                  disabled={
                    loading ||
                    busy ||
                    !sourceId ||
                    availableTargets.length === 0
                  }
                  className="w-full rounded-xl border border-zinc-700 bg-[#110d18] p-3 text-white outline-none focus:border-pink-500 disabled:opacity-50"
                >
                  <option value="">
                    Choisir une entité
                  </option>

                  {availableTargets.map((entity) => (
                    <option key={entity.id} value={entity.id}>
                      {entity.name} (ID : {entity.id})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* RELATION TYPE */}

            <div>
              <label
                htmlFor="relationType"
                className="mb-2 block text-sm text-zinc-300"
              >
                Type de relation
              </label>

              <input
                id="relationType"
                type="text"
                value={relationType}
                onChange={(e) => {
                  setRelationType(e.target.value);
                  setError(null);
                  setSuccess(null);
                }}
                placeholder="Exemple : lives_in, related_to, belongs_to..."
                maxLength={100}
                required
                disabled={busy || loading}
                className="w-full rounded-xl border border-zinc-700 bg-[#110d18] p-3 text-white outline-none placeholder:text-zinc-600 focus:border-pink-500 disabled:opacity-50"
              />
            </div>

            {/* SUBMIT */}

            <button
              type="submit"
              disabled={
                saving ||
                busy ||
                loading ||
                entities.length < 2
              }
              className="rounded-xl bg-pink-600 px-6 py-3 font-semibold transition hover:bg-pink-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? "Création..." : "Créer la relation"}
            </button>

            {entities.length < 2 && !loading && (
              <p className="text-sm text-amber-400">
                Il faut au moins deux entités pour créer une relation.
              </p>
            )}
          </form>
        </section>

        {/* RELATIONS LIST */}

        <section className="rounded-2xl border border-pink-500/20 bg-[#1a1220] p-6">

          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-bold">
              Relations existantes
            </h2>

            <button
              type="button"
              onClick={() => void handleRefresh()}
              disabled={loading || busy}
              className="rounded-lg border border-zinc-700 px-4 py-2 text-sm transition hover:border-pink-500 disabled:opacity-50"
            >
              {loading ? "Actualisation..." : "Actualiser"}
            </button>
          </div>

          {loading ? (
            <p className="py-8 text-center text-zinc-400">
              Chargement des relations...
            </p>
          ) : relations.length === 0 ? (
            <p className="py-8 text-center text-zinc-400">
              Aucune relation enregistrée.
            </p>
          ) : (
            <div className="space-y-3">

              {relations.map((relation) => (
                <div
                  key={relation.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-zinc-800 bg-[#110d18] p-4"
                >

                  <div className="min-w-0 flex-1">

                    <div className="flex flex-wrap items-center gap-2 text-sm font-semibold">
                      <span className="text-pink-300">
                        {relation.source_entity_name}
                      </span>

                      <span className="text-zinc-500">
                        →
                      </span>

                      <span className="text-fuchsia-300">
                        {relation.target_entity_name}
                      </span>
                    </div>

                    <p className="mt-2 text-sm text-zinc-400">
                      Relation : {relation.relation_type}
                    </p>

                    <p className="mt-1 text-xs text-zinc-600">
                      ID : {relation.id}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => void handleDelete(relation.id)}
                    disabled={busy}
                    className="rounded-lg border border-red-500/30 px-4 py-2 text-sm text-red-300 transition hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {deletingId === relation.id
                      ? "Suppression..."
                      : "Supprimer"}
                  </button>

                </div>
              ))}

            </div>
          )}
        </section>
      </div>
    </main>
  );
}