"use client";

import { useState } from "react";

import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

import { Animal, AnimalCreate } from "@/types/animal";

interface AnimalFormProps {
  animal?: Animal;
  onSubmit: (animal: AnimalCreate) => Promise<void>;
}

export default function AnimalForm({
  animal,
  onSubmit,
}: AnimalFormProps) {

  const [form, setForm] = useState<AnimalCreate>({
    name: animal?.name ?? "",
    description: animal?.description ?? "",
    category: animal?.category ?? "",
  });

  const [loading, setLoading] = useState(false);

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

  return (
    <form
      onSubmit={handleSubmit}
      className="
        rounded-xl
        border
        bg-white
        p-6
        shadow-sm
        flex
        flex-col
        gap-4
      "
    >

      <h2 className="
        text-2xl
        font-bold
        text-gray-900
      ">
        {animal
          ? "Modifier un animal"
          : "Ajouter un animal 🐾"}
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
      >
        {loading
          ? "Enregistrement..."
          : animal
            ? "Modifier"
            : "Ajouter"}
      </Button>

    </form>
  );
}