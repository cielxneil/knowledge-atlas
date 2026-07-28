import { fetcher } from "@/lib/fetcher";
import {
  Animal,
  AnimalCreate,
  AnimalUpdate,
} from "@/types/animal";

export async function getAnimals(): Promise<Animal[]> {
  return fetcher<Animal[]>("/animals/");
}

export async function getAnimal(id: number): Promise<Animal> {
  return fetcher<Animal>(`/animals/${id}`);
}

export async function createAnimal(
  animal: AnimalCreate
): Promise<Animal> {
  return fetcher<Animal>("/animals/", {
    method: "POST",
    body: JSON.stringify(animal),
  });
}

export async function updateAnimal(
  id: number,
  animal: AnimalUpdate
): Promise<Animal> {
  return fetcher<Animal>(`/animals/${id}`, {
    method: "PUT",
    body: JSON.stringify(animal),
  });
}

export async function deleteAnimal(id: number): Promise<void> {
  await fetcher<void>(`/animals/${id}`, {
    method: "DELETE",
  });
}