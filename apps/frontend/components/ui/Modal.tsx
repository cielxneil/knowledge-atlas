import { ReactNode } from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

export default function Modal({
  isOpen,
  onClose,
  title,
  children,
}: ModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="
        fixed
        inset-0
        z-50
        flex
        items-center
        justify-center
        bg-black/50
        p-4
      "
    >
      <div
        className="
          w-full
          max-w-md
          rounded-xl
          bg-white
          p-6
          shadow-xl
        "
      >
        <div
          className="
            mb-6
            flex
            items-center
            justify-between
          "
        >
          <h2
            className="
              text-xl
              font-bold
              text-gray-900
            "
          >
            {title}
          </h2>

          <button
            type="button"
            onClick={onClose}
            className="
              text-gray-500
              transition
              hover:text-black
            "
            aria-label="Fermer"
          >
            ✕
          </button>
        </div>

        {children}
      </div>
    </div>
  );
}