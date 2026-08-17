import type { Animal } from "@/types/animal";

// ============================================================
// Props
// ============================================================

interface Props {
  animal: Animal;
  onEdit: (animal: Animal) => void;
  onDelete: (id: number) => void;
}

// ============================================================
// Component
// ============================================================

export default function AnimalCard({
  animal,
  onEdit,
  onDelete,
}: Props) {
  return (
    <article
      className="
        rounded-xl
        border
        border-gray-200
        bg-white
        p-5
        shadow-sm
        transition
        hover:shadow-md
      "
    >
      {/* ================================================== */}
      {/* Name */}
      {/* ================================================== */}

      <h2 className="text-2xl font-bold text-gray-900">
        {animal.name}
      </h2>

      {/* ================================================== */}
      {/* Category */}
      {/* ================================================== */}

      <span
        className="
          mt-3
          inline-block
          rounded-full
          border
          border-blue-200
          bg-blue-50
          px-3
          py-1
          text-sm
          text-blue-700
        "
      >
        {animal.category}
      </span>

      {/* ================================================== */}
      {/* Description */}
      {/* ================================================== */}

      <p className="mt-4 text-gray-600">
        {animal.description ??
          "Aucune description disponible."}
      </p>

      {/* ================================================== */}
      {/* Habitat */}
      {/* ================================================== */}

      <div className="mt-5">
        <h3 className="font-bold text-gray-900">
          Habitat
        </h3>

        <p className="mt-1 text-gray-500">
          {animal.habitat ??
            "Information à compléter"}
        </p>
      </div>

      {/* ================================================== */}
      {/* Characteristics */}
      {/* ================================================== */}

      <div className="mt-5">
        <h3 className="font-bold text-gray-900">
          Particularités
        </h3>

        {animal.characteristics &&
        animal.characteristics.length > 0 ? (
          <ul
            className="
              ml-5
              mt-1
              list-disc
              text-gray-500
            "
          >
            {animal.characteristics.map(
              (item, index) => (
                <li key={`${item}-${index}`}>
                  {item}
                </li>
              ),
            )}
          </ul>
        ) : (
          <p className="mt-1 text-gray-500">
            Information à compléter
          </p>
        )}
      </div>

      {/* ================================================== */}
      {/* Scientific name */}
      {/* ================================================== */}

      {animal.scientific_name && (
        <div className="mt-5">
          <h3 className="font-bold text-gray-900">
            Nom scientifique
          </h3>

          <p className="mt-1 italic text-gray-500">
            {animal.scientific_name}
          </p>
        </div>
      )}

      {/* ================================================== */}
      {/* Actions */}
      {/* ================================================== */}

      <div className="mt-6 flex gap-3">
        <button
          type="button"
          onClick={() => onEdit(animal)}
          className="
            rounded-lg
            bg-blue-600
            px-4
            py-2
            text-sm
            font-medium
            text-white
            transition
            hover:bg-blue-700
          "
        >
          Modifier
        </button>

        <button
          type="button"
          onClick={() => onDelete(animal.id)}
          className="
            rounded-lg
            bg-red-600
            px-4
            py-2
            text-sm
            font-medium
            text-white
            transition
            hover:bg-red-700
          "
        >
          Supprimer
        </button>
      </div>
    </article>
  );
}