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

  // ==========================================================
  // DELETE
  // ==========================================================

  async function handleDelete() {
    if (!selectedAnimal) {
      return;
    }

    try {
      setDeleteLoading(true);

      await removeAnimal(
        selectedAnimal.id
      );

      setSelectedAnimal(null);
    } finally {
      setDeleteLoading(false);
    }
  }

  // ==========================================================
  // UPDATE
  // ==========================================================

  async function handleUpdate(
    animal: AnimalCreate
  ) {
    if (!editingAnimal) {
      return;
    }

    await editAnimal(
      editingAnimal.id,
      animal
    );

    setEditingAnimal(null);
  }

  // ==========================================================
  // CREATE
  // ==========================================================

  async function handleCreate(
    animal: AnimalCreate
  ) {
    await addAnimal(animal);
  }

  // ==========================================================
  // RENDER
  // ==========================================================

  return (
    <main
      className="
        min-h-screen
        bg-black
        p-6
        text-white
        md:p-10
      "
    >
      <div className="mx-auto max-w-7xl">

        {/* ====================================================
            HEADER
        ==================================================== */}

        <header className="mb-10">
          <h1
            className="
              text-4xl
              font-bold
              text-red-500
              md:text-5xl
            "
          >
            Knowledge Atlas 🧠
          </h1>

          <p className="mt-3 text-gray-400">
            Explore la base de connaissances
            du monde vivant.
          </p>
        </header>

        {/* ====================================================
            ERROR
        ==================================================== */}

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

        {/* ====================================================
            CREATE FORM
        ==================================================== */}

        <section className="mb-10">
          <AnimalForm
            onSubmit={handleCreate}
          />
        </section>

        {/* ====================================================
            ANIMAL LIST
        ==================================================== */}

        {loading ? (
          <div
            className="
              flex
              items-center
              justify-center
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
              const animal =
                animals.find(
                  (a) => a.id === id
                );

              if (animal) {
                setSelectedAnimal(animal);
              }
            }}
          />
        )}

        {/* ====================================================
            DELETE DIALOG
        ==================================================== */}

        <AnimalDeleteDialog
          isOpen={
            selectedAnimal !== null
          }
          animalName={
            selectedAnimal?.name ?? ""
          }
          loading={deleteLoading}
          onCancel={() =>
            setSelectedAnimal(null)
          }
          onConfirm={handleDelete}
        />

        {/* ====================================================
            EDIT MODAL
        ==================================================== */}

        <Modal
          isOpen={
            editingAnimal !== null
          }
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