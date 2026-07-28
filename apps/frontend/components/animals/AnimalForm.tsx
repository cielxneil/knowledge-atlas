"use client";

import { useEffect, useState } from "react";

import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

import {
  Animal,
  AnimalCreate,
} from "@/types/animal";

interface AnimalFormProps {
  onSubmit: (animal: AnimalCreate) => Promise<void>;
  animal?: Animal;
}

export default function AnimalForm({
  onSubmit,
  animal,
}: AnimalFormProps) {

  const [form, setForm] = useState<AnimalCreate>({
    name: "",
    description: "",
    category: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (animal) {
      setForm({
        name: animal.name,
        description: animal.description,
        category: animal.category,
      });
    }
  }, [animal]);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.description.trim() ||
      !form.category.trim()
    ) {
      return;
    }

    try {
      setLoading(true);

      await onSubmit(form);

      if (!animal) {
        setForm({
          name: "",
          description: "",
          category: "",
        });
      }

    } finally {
      setLoading(false);
    }
  }

  const isEditing = Boolean(animal);

  return (
    <form
      onSubmit={handleSubmit}
      className="
        rounded-xl
        border
        border-zinc-800
        bg-zinc-900
        p-6
        shadow-lg
        flex
        flex-col
        gap-5
      "
    >

      <h2 className="
        text-2xl
        font-bold
        text-red-500
      ">
        {isEditing
          ? "Modifier un animal 🐾"
          : "Ajouter un animal 🐾"
        }
      </h2>

      <Input
        label="Nom"
        name="name"
        placeholder="Lion"
        value={form.name}
        onChange={handleChange}
        required
      />

      <Input
        label="Description"
        name="description"
        placeholder="Grand félin sauvage"
        value={form.description}
        onChange={handleChange}
        required
      />

      <Input
        label="Catégorie"
        name="category"
        placeholder="Mammifère"
        value={form.category}
        onChange={handleChange}
        required
      />

      <Button
        type="submit"
        disabled={loading}
        variant={isEditing ? "secondary" : "primary"}
      >
        {loading
          ? "Enregistrement..."
          : isEditing
            ? "Sauvegarder"
            : "Ajouter"
        }
      </Button>

    </form>
  );
}