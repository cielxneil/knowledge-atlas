"use client";

import { useState } from "react";

import AnimalForm from "@/components/animals/AnimalForm";
import AnimalList from "@/components/animals/AnimalList";
import AnimalDeleteDialog from "@/components/animals/AnimalDeleteDialog";
import Modal from "@/components/ui/Modal";

import { useAnimals } from "@/hooks/useAnimals";

import {
  Animal,
  AnimalCreate,
} from "@/types/animal";

export default function AnimalsPage() {
  const {
    animals,
    loading,
    error,
    addAnimal,
    editAnimal,
    removeAnimal,
  } = useAnimals();

  const [selectedAnimal, setSelectedAnimal] =
    useState<Animal | null>(null);

  const [editingAnimal, setEditingAnimal] =
    useState<Animal | null>(null);

  const [deleteLoading, setDeleteLoading] =
    useState(false);

  async function handleDelete() {
    if (!selectedAnimal) return;

    try {
      setDeleteLoading(true);

      await removeAnimal(selectedAnimal.id);

      setSelectedAnimal(null);
    } finally {
      setDeleteLoading(false);
    }
  }

  async function handleUpdate(
    animal: AnimalCreate
  ) {
    if (!editingAnimal) return;

    await editAnimal(editingAnimal.id, animal);

    setEditingAnimal(null);
  }

  return (
    <main
      className="
        min-h-screen
        bg-black
        text-white
        p-6
        md:p-10
      "
    >
      <div className="mx-auto max-w-7xl">
        <header className="mb-10">
          <h1
            className="
              text-4xl
              md:text-5xl
              font-bold
              text-red-500
            "
          >
            Knowledge Atlas 🧠
          </h1>

          <p className="mt-3 text-gray-400">
            Explore la base de connaissances du monde vivant.
          </p>
        </header>

        {error && (
          <div
            className="
              mb-8
              rounded-xl
              border
              border-red-700
              bg-red-950
              p-4
              text-red-300
            "
          >
            {error}
          </div>
        )}

        <section className="mb-10">
          <AnimalForm
            onSubmit={addAnimal}
          />
        </section>

        {loading ? (
          <div
            className="
              flex
              justify-center
              items-center
              p-20
              text-gray-400
            "
          >
            Chargement des animaux...
          </div>
        ) : (
          <AnimalList
            animals={animals}
            onEdit={(animal) =>
              setEditingAnimal(animal)
            }
            onDelete={(id) => {
              const animal = animals.find(
                (a) => a.id === id
              );

              if (animal) {
                setSelectedAnimal(animal);
              }
            }}
          />
        )}

        <AnimalDeleteDialog
          isOpen={selectedAnimal !== null}
          animalName={
            selectedAnimal?.name ?? ""
          }
          loading={deleteLoading}
          onCancel={() =>
            setSelectedAnimal(null)
          }
          onConfirm={handleDelete}
        />

        <Modal
          isOpen={editingAnimal !== null}
          onClose={() =>
            setEditingAnimal(null)
          }
          title="Modifier un animal"
        >
          {editingAnimal && (
            <AnimalForm
              animal={editingAnimal}
              onSubmit={handleUpdate}
            />
          )}
        </Modal>
      </div>
    </main>
  );
}