import { useEffect } from "react";

interface EditDialogProps {
  isOpen: boolean;
  value: string;
  onChange: (value: string) => void;
  onSave: () => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export default function EditDialog({
  isOpen,
  value,
  onChange,
  onSave,
  onCancel,
  isLoading = false,
}: EditDialogProps) {
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (!isOpen) return;
      
      if (e.key === "Enter") {
        onSave();
      } else if (e.key === "Escape") {
        onCancel();
      }
    };

    document.addEventListener("keydown", handleKeyPress);
    return () => document.removeEventListener("keydown", handleKeyPress);
  }, [isOpen, onSave, onCancel]);

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onCancel();
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className="edit-overlay active fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center"
      onClick={handleOverlayClick}
      data-testid="edit-overlay"
    >
      <div className="edit-dialog bg-white rounded-xl p-5 mx-5 w-full max-w-sm">
        <h3 className="text-lg font-medium mb-4" data-testid="text-edit-title">
          Edit Field
        </h3>
        
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          autoFocus
          data-testid="input-edit-value"
        />
        
        <div className="flex space-x-3 mt-4">
          <button
            onClick={onSave}
            disabled={isLoading}
            className="flex-1 bg-primary text-white py-3 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            data-testid="button-save"
          >
            {isLoading ? "Saving..." : "Save"}
          </button>
          <button
            onClick={onCancel}
            disabled={isLoading}
            className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            data-testid="button-cancel"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
