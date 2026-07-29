"use client";

import { useEffect, useState } from "react";

import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

import {
  Animal,
  AnimalCreate,
} from "@/types/animal";

interface AnimalFormProps {
  animal?: Animal;
  onSubmit: (
    animal: AnimalCreate
  ) => Promise<void>;
}

export default function AnimalForm({
  animal,
  onSubmit,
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
    } else {
      setForm({
        name: "",
        description: "",
        category: "",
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

  return (
    <form
      onSubmit={handleSubmit}
      className="
        flex
        flex-col
        gap-4
      "
    >
      <h2
        className="
          text-2xl
          font-bold
          text-red-500
        "
      >
        {animal
          ? "Modifier un animal"
          : "Ajouter un animal"}
      </h2>

      <Input
        label="Nom"
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Lion"
        required
      />

      <Input
        label="Description"
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Description..."
        required
      />

      <Input
        label="Catégorie"
        name="category"
        value={form.category}
        onChange={handleChange}
        placeholder="Mammifère"
        required
      />

      <Button
        type="submit"
        disabled={loading}
      >
        {loading
          ? animal
            ? "Modification..."
            : "Ajout..."
          : animal
          ? "Modifier"
          : "Ajouter"}
      </Button>
    </form>
  );
}