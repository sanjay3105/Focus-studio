import { Edit2, Trash2, Plus, RefreshCcw } from 'lucide-react';

interface InlineControlsProps {
  onEdit?: () => void;
  onDelete?: () => void;
  onAdd?: () => void;
  onReplace?: () => void;
  variant?: 'item' | 'section';
}

export default function InlineControls({
  onEdit,
  onDelete,
  onAdd,
  onReplace,
  variant = 'item',
}: InlineControlsProps) {
  return (
    <div
      className={`flex items-center gap-1.5 p-1.5 bg-white/95 dark:bg-[#241D1A]/95 backdrop-blur-md rounded-full shadow-lg border border-[#E9E1D8] dark:border-[#3A302B] pointer-events-auto ${
        variant === 'section' ? 'mb-4' : ''
      }`}
    >
      {onAdd && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onAdd();
          }}
          className="px-3 py-1.5 text-[#B98235] hover:bg-[#F0E7DA] dark:hover:bg-[#322925] rounded-full transition-colors flex items-center gap-1.5 cursor-pointer"
        >
          <Plus size={15} />
          <span className="text-xs font-semibold uppercase tracking-wider">Add Photo</span>
        </button>
      )}

      {onReplace && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onReplace();
          }}
          className="p-2 text-[#241D1A] dark:text-[#E8CFA8] hover:bg-[#F0E7DA] dark:hover:bg-[#322925] rounded-full transition-colors cursor-pointer"
          title="Replace Image"
          aria-label="Replace Image"
        >
          <RefreshCcw size={15} />
        </button>
      )}

      {onEdit && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onEdit();
          }}
          className="p-2 text-[#B98235] hover:bg-[#F0E7DA] dark:hover:bg-[#322925] rounded-full transition-colors cursor-pointer"
          title="Edit Title"
          aria-label="Edit Title"
        >
          <Edit2 size={15} />
        </button>
      )}

      {onDelete && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className="p-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-full transition-colors cursor-pointer"
          title="Delete"
          aria-label="Delete"
        >
          <Trash2 size={15} />
        </button>
      )}
    </div>
  );
}
