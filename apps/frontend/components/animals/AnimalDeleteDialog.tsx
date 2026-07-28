"use client";

import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";

interface AnimalDeleteDialogProps {
  isOpen: boolean;
  animalName: string;
  loading: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function AnimalDeleteDialog({
  isOpen,
  animalName,
  loading,
  onCancel,
  onConfirm,
}: AnimalDeleteDialogProps) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onCancel}
      title="Supprimer un animal"
    >
      <div className="space-y-6">
        <p className="text-gray-700">
          Voulez-vous vraiment supprimer{" "}
          <span className="font-bold">
            {animalName}
          </span>{" "}
          ?
        </p>

        <div className="flex justify-end gap-3">
          <Button
            variant="secondary"
            onClick={onCancel}
            disabled={loading}
          >
            Annuler
          </Button>

          <Button
            variant="danger"
            onClick={onConfirm}
            disabled={loading}
          >
            {loading
              ? "Suppression..."
              : "Supprimer"}
          </Button>
        </div>
      </div>
    </Modal>
  );
}