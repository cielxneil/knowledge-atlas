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
    <div
      className="
        rounded-xl
        border
        border-red-900
        bg-zinc-900
        p-5
        shadow-lg
        transition
        hover:border-red-500
      "
    >
      <h2
        className="
          text-2xl
          font-bold
          text-red-500
        "
      >
        {animal.name}
      </h2>

      <p
        className="
          mt-3
          text-gray-300
        "
      >
        {animal.description}
      </p>

      <span
        className="
          mt-4
          inline-block
          rounded-full
          border
          border-red-500
          bg-black
          px-3
          py-1
          text-sm
          text-red-400
        "
      >
        {animal.category}
      </span>

      <div
        className="
          mt-6
          flex
          gap-3
        "
      >
        <button
          onClick={() => onEdit(animal)}
          className="
            rounded-lg
            bg-blue-600
            px-4
            py-2
            text-white
            transition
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
            transition
            hover:bg-red-700
          "
        >
          Supprimer
        </button>
      </div>
    </div>
  );
}