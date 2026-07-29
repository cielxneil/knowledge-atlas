"use client";

import { useEffect, useState } from "react";

import {
  getAnimals,
  createAnimal,
  updateAnimal,
  deleteAnimal,
} from "@/services/animal.service";

import {
  Animal,
  AnimalCreate,
  AnimalUpdate,
} from "@/types/animal";

export function useAnimals() {
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function loadAnimals() {
    try {
      setLoading(true);
      setError(null);

      const data = await getAnimals();

      setAnimals(data);
    } catch (error) {
      console.error(error);
      setError("Impossible de charger les animaux.");
    } finally {
      setLoading(false);
    }
  }

  async function addAnimal(animal: AnimalCreate) {
    try {
      setError(null);

      await createAnimal(animal);

      await loadAnimals();
    } catch (error) {
      console.error(error);
      setError("Impossible d'ajouter l'animal.");
    }
  }

  async function editAnimal(
    id: number,
    animal: AnimalUpdate
  ) {
    try {
      setError(null);

      await updateAnimal(id, animal);

      await loadAnimals();
    } catch (error) {
      console.error(error);
      setError("Impossible de modifier l'animal.");
    }
  }

  async function removeAnimal(id: number) {
    try {
      setError(null);

      await deleteAnimal(id);

      await loadAnimals();
    } catch (error) {
      console.error(error);
      setError("Impossible de supprimer l'animal.");
    }
  }

  useEffect(() => {
  async function init() {
    await loadAnimals();
  }

  init();
  }, []);

  return {
    animals,
    loading,
    error,

    reload: loadAnimals,

    addAnimal,
    editAnimal,
    removeAnimal,
  };
}