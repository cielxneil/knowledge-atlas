import { Animal } from "@/types/animal";

interface Props {
  animal: Animal;
  onEdit: (animal: Animal) => void;
  onDelete: (id: number) => void;
}

export default function AnimalCard({
  animal,
  onEdit,
  onDelete,
}: Props) {
  return (
    <div className="
      rounded-xl
      border
      border-red-900
      bg-zinc-900
      p-5
      shadow-lg
    ">
      {/* Nom de l'entité */}
      <h2 className="
        text-2xl
        font-bold
        text-red-500
      ">
        {animal.name}
      </h2>

      {/* Catégorie de l'animal */}
      <span className="
        inline-block
        mt-3
        rounded-full
        border
        border-red-500
        px-3
        py-1
        text-sm
        text-red-300
      ">
        {animal.category}
      </span>

      {/* Description générale */}
      <p className="mt-4 text-gray-300">
        {animal.description}
      </p>

      {/* Habitat */}
      <div className="mt-5">
        <h3 className="font-bold text-white">
          Habitat
        </h3>

        <p className="text-gray-400">
          {animal.habitat ?? "Information à compléter"}
        </p>
      </div>

      {/* Particularités */}
      <div className="mt-5">
        <h3 className="font-bold text-white">
          Particularités
        </h3>

        {animal.characteristics &&
        animal.characteristics.length > 0 ? (
          <ul className="
            list-disc
            ml-5
            text-gray-400
          ">
            {animal.characteristics.map((item, index) => (
              <li key={index}>
                {item}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-400">
            Information à compléter
          </p>
        )}
      </div>

      {/* Actions CRUD */}
      <div className="mt-6 flex gap-3">
        <button
          onClick={() => onEdit(animal)}
          className="
            rounded-lg
            bg-blue-600
            px-4
            py-2
            text-white
            hover:bg-blue-700
          "
        >
          Modifier
        </button>

        <button
          onClick={() => onDelete(animal.id)}
          className="
            rounded-lg
            bg-red-600
            px-4
            py-2
            text-white
            hover:bg-red-700
          "
        >
          Supprimer
        </button>
      </div>
    </div>
  );
}