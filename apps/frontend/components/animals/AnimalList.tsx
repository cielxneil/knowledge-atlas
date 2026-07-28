import { Animal } from "@/types/animal";

import AnimalCard from "@/components/animals/AnimalCard";

interface AnimalListProps {
  animals: Animal[];
  onEdit: (animal: Animal) => void;
  onDelete: (id: number) => void;
}

export default function AnimalList({
  animals,
  onEdit,
  onDelete,
}: AnimalListProps) {
  if (animals.length === 0) {
    return (
      <div
        className="
          flex
          items-center
          justify-center
          rounded-xl
          border
          bg-gray-50
          p-10
          text-gray-500
        "
      >
        Aucun animal trouvé 🐾
      </div>
    );
  }

  return (
    <section
      className="
        grid
        grid-cols-1
        gap-6
        md:grid-cols-2
        lg:grid-cols-3
      "
    >
      {animals.map((animal) => (
        <AnimalCard
          key={animal.id}
          animal={animal}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </section>
  );
}
