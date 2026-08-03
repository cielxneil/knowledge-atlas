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

  // Etat du formulaire de connaissance
  const [form, setForm] = useState<AnimalCreate>({
    name: animal?.name ?? "",
    description: animal?.description ?? "",
    category: animal?.category ?? "",
    habitat: animal?.habitat ?? "",
    characteristics: animal?.characteristics ?? [],
  });

  // Champ temporaire pour ajouter une particularité
  const [characteristic, setCharacteristic] = useState("");

  const [loading, setLoading] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function addCharacteristic() {
    if (!characteristic.trim()) return;

    setForm({
      ...form,
      characteristics: [
        ...(form.characteristics ?? []),
        characteristic,
      ],
    });

    setCharacteristic("");
  }

  function removeCharacteristic(index: number) {
    setForm({
      ...form,
      characteristics: form.characteristics?.filter(
        (_, i) => i !== index
      ),
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      setLoading(true);

      await onSubmit(form);

      if (!animal) {
        setForm({
          name: "",
          description: "",
          category: "",
          habitat: "",
          characteristics: [],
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
        border-red-900
        bg-zinc-900
        p-6
        shadow-lg
        flex
        flex-col
        gap-5
      "
    >
      <h2 className="text-2xl font-bold text-red-500">
        {animal
          ? "Modifier une connaissance"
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

      <Input
        label="Habitat"
        name="habitat"
        placeholder="Savane africaine"
        value={form.habitat ?? ""}
        onChange={handleChange}
      />

      <div>
        <label className="block mb-2 text-white font-semibold">
          Particularités
        </label>

        <div className="flex gap-2">
          <input
            value={characteristic}
            onChange={(e) => setCharacteristic(e.target.value)}
            placeholder="Ex: Prédateur alpha"
            className="
              flex-1
              rounded-lg
              bg-black
              border
              border-red-900
              px-3
              py-2
              text-white
            "
          />

          <button
            type="button"
            onClick={addCharacteristic}
            className="
              rounded-lg
              bg-red-600
              px-4
              text-white
            "
          >
            +
          </button>
        </div>

        <ul className="mt-3 space-y-2">
          {form.characteristics?.map((item, index) => (
            <li
              key={index}
              className="
                flex
                justify-between
                rounded-lg
                bg-black
                px-3
                py-2
                text-gray-300
              "
            >
              {item}

              <button
                type="button"
                onClick={() => removeCharacteristic(index)}
                className="text-red-400"
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Button type="submit" disabled={loading}>
        {loading
          ? "Enregistrement..."
          : animal
            ? "Modifier"
            : "Ajouter"}
      </Button>
    </form>
  );
}