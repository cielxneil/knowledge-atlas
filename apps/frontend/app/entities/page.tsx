"use client";

import { useCallback, useEffect, useState } from "react";

import {
  createEntity,
  deleteEntity,
  getEntities,
  getEntityTypes,
  updateEntity,
} from "@/services/entity.service";

import type {
  Entity,
  EntityCreate,
  EntityType,
  EntityUpdate,
} from "@/types/entity";

interface EntityFormState {
  type_id: string;
  name: string;
  description: string;
  metadata: string;
}

const initialForm: EntityFormState = {
  type_id: "",
  name: "",
  description: "",
  metadata: "{}",
};

export default function EntitiesPage() {
  const [entities, setEntities] = useState<Entity[]>([]);
  const [entityTypes, setEntityTypes] = useState<EntityType[]>([]);

  const [form, setForm] = useState<EntityFormState>(initialForm);
  const [editingEntity, setEditingEntity] = useState<Entity | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const [entitiesData, typesData] = await Promise.all([
        getEntities(),
        getEntityTypes(),
      ]);

      setEntities(entitiesData);
      setEntityTypes(typesData);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Impossible de charger les données.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  function handleChange(
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  function resetForm() {
    setForm({
      ...initialForm,
      type_id: entityTypes[0]
        ? String(entityTypes[0].id)
        : "",
    });

    setEditingEntity(null);
  }

  function startEditing(entity: Entity) {
    setEditingEntity(entity);

    setForm({
      type_id: String(entity.type_id),
      name: entity.name,
      description: entity.description ?? "",
      metadata: JSON.stringify(entity.metadata ?? {}, null, 2),
    });

    setError("");
    setSuccess("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (!form.type_id) {
      setError("Veuillez sélectionner un type d'entité.");
      return;
    }

    let metadata: Record<string, unknown>;

    try {
      const parsed: unknown = JSON.parse(form.metadata);

      if (
        parsed === null ||
        typeof parsed !== "object" ||
        Array.isArray(parsed)
      ) {
        throw new Error(
          "Les métadonnées doivent être un objet JSON.",
        );
      }

      metadata = parsed as Record<string, unknown>;
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Le format des métadonnées JSON est invalide.",
      );
      return;
    }

    const typeId = Number(form.type_id);

    if (!Number.isInteger(typeId) || typeId <= 0) {
      setError("Le type sélectionné est invalide.");
      return;
    }

    try {
      setSaving(true);

      if (editingEntity) {
        const payload: EntityUpdate = {
          type_id: typeId,
          name: form.name.trim(),
          description: form.description.trim() || null,
          metadata,
        };

        await updateEntity(editingEntity.id, payload);
        setSuccess("Entité modifiée avec succès.");
      } else {
        const payload: EntityCreate = {
          type_id: typeId,
          name: form.name.trim(),
          description: form.description.trim() || null,
          metadata,
        };

        await createEntity(payload);
        setSuccess("Entité créée avec succès.");
      }

      resetForm();
      await loadData();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Une erreur est survenue pendant l'enregistrement.",
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(entity: Entity) {
    const confirmed = window.confirm(
      `Voulez-vous vraiment supprimer l'entité « ${entity.name} » ?`,
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      await deleteEntity(entity.id);

      if (editingEntity?.id === entity.id) {
        resetForm();
      }

      setSuccess("Entité supprimée avec succès.");
      await loadData();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Impossible de supprimer cette entité.",
      );
    }
  }

  return (
    <main className="min-h-screen bg-black px-6 py-10 text-white">
      <div className="mx-auto max-w-7xl space-y-10">

        <section>
          <h1 className="text-3xl font-bold text-red-500">
            Gestion des entités
          </h1>

          <p className="mt-2 text-gray-400">
            Créez, consultez, modifiez et supprimez les connaissances
            de votre Knowledge Atlas.
          </p>
        </section>

        {error && (
          <div
            role="alert"
            className="rounded-lg border border-red-800 bg-red-950/50 p-4 text-red-300"
          >
            {error}
          </div>
        )}

        {success && (
          <div
            role="status"
            className="rounded-lg border border-green-800 bg-green-950/40 p-4 text-green-300"
          >
            {success}
          </div>
        )}

        <section className="rounded-xl border border-red-900 bg-zinc-900 p-6 shadow-lg">
          <h2 className="mb-6 text-xl font-bold text-red-400">
            {editingEntity ? "Modifier une entité" : "Ajouter une entité"}
          </h2>

          {entityTypes.length === 0 && !loading && (
            <p className="mb-4 text-amber-300">
              Aucun type d'entité disponible. Vérifiez les types
              enregistrés dans Knowledge Atlas.
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="type_id"
                className="mb-2 block text-sm font-medium text-gray-200"
              >
                Type d'entité
              </label>

              <select
                id="type_id"
                name="type_id"
                value={form.type_id}
                onChange={handleChange}
                required
                disabled={entityTypes.length === 0 || saving}
                className="w-full rounded-lg border border-zinc-700 bg-black px-4 py-3 text-white outline-none focus:border-red-500"
              >
                <option value="">Sélectionner un type</option>

                {entityTypes.map((type) => (
                  <option key={type.id} value={type.id}>
                    {type.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium text-gray-200"
              >
                Nom
              </label>

              <input
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Exemple : Lion"
                required
                minLength={1}
                maxLength={200}
                disabled={saving}
                className="w-full rounded-lg border border-zinc-700 bg-black px-4 py-3 text-white outline-none focus:border-red-500"
              />
            </div>

            <div>
              <label
                htmlFor="description"
                className="mb-2 block text-sm font-medium text-gray-200"
              >
                Description
              </label>

              <textarea
                id="description"
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={3}
                placeholder="Description de cette entité..."
                disabled={saving}
                className="w-full rounded-lg border border-zinc-700 bg-black px-4 py-3 text-white outline-none focus:border-red-500"
              />
            </div>

            <div>
              <label
                htmlFor="metadata"
                className="mb-2 block text-sm font-medium text-gray-200"
              >
                Métadonnées (JSON)
              </label>

              <textarea
                id="metadata"
                name="metadata"
                value={form.metadata}
                onChange={handleChange}
                rows={5}
                spellCheck={false}
                disabled={saving}
                className="w-full rounded-lg border border-zinc-700 bg-black px-4 py-3 font-mono text-sm text-green-300 outline-none focus:border-red-500"
              />

              <p className="mt-2 text-xs text-gray-500">
                Saisissez un objet JSON, par exemple : {" "}
                <code>{"{ \"habitat\": \"Savane\" }"}</code>
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={saving || entityTypes.length === 0}
                className="rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {saving
                  ? "Enregistrement..."
                  : editingEntity
                    ? "Enregistrer les modifications"
                    : "Créer l'entité"}
              </button>

              {editingEntity && (
                <button
                  type="button"
                  onClick={resetForm}
                  disabled={saving}
                  className="rounded-lg border border-zinc-600 px-6 py-3 font-medium text-gray-300 transition hover:bg-zinc-800"
                >
                  Annuler
                </button>
              )}
            </div>
          </form>
        </section>

        <section>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-bold text-red-400">
              Entités enregistrées
            </h2>

            <span className="rounded-full border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm text-gray-300">
              {entities.length} entité(s)
            </span>
          </div>

          {loading ? (
            <p className="py-8 text-center text-gray-400">
              Chargement des entités...
            </p>
          ) : entities.length === 0 ? (
            <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-8 text-center text-gray-400">
              Aucune entité enregistrée pour le moment.
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {entities.map((entity) => (
                <article
                  key={entity.id}
                  className="flex flex-col rounded-xl border border-zinc-800 bg-zinc-900 p-5 transition hover:border-red-900"
                >
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <h3 className="text-lg font-bold text-white">
                      {entity.name}
                    </h3>

                    <span className="shrink-0 rounded-full bg-red-950 px-3 py-1 text-xs text-red-300">
                      {entity.type_name}
                    </span>
                  </div>

                  <p className="mb-4 min-h-12 whitespace-pre-wrap text-sm text-gray-400">
                    {entity.description || "Aucune description."}
                  </p>

                  {entity.metadata &&
                    Object.keys(entity.metadata).length > 0 && (
                      <details className="mb-4">
                        <summary className="cursor-pointer text-sm text-gray-400 hover:text-white">
                          Voir les métadonnées
                        </summary>

                        <pre className="mt-2 overflow-x-auto rounded-lg bg-black p-3 text-xs text-green-300">
                          {JSON.stringify(entity.metadata, null, 2)}
                        </pre>
                      </details>
                    )}

                  <div className="mt-auto flex gap-3 border-t border-zinc-800 pt-4">
                    <button
                      type="button"
                      onClick={() => startEditing(entity)}
                      className="flex-1 rounded-lg bg-zinc-800 px-3 py-2 text-sm font-medium text-white transition hover:bg-zinc-700"
                    >
                      Modifier
                    </button>

                    <button
                      type="button"
                      onClick={() => void handleDelete(entity)}
                      className="flex-1 rounded-lg border border-red-900 px-3 py-2 text-sm font-medium text-red-400 transition hover:bg-red-950"
                    >
                      Supprimer
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

      </div>
    </main>
  );
}
