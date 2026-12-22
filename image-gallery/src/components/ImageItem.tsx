import { useSortable } from "@dnd-kit/sortable";
import type { Image } from "../types/image";
import { CSS } from "@dnd-kit/utilities";
import { Star, Trash2, Move } from "lucide-react";

interface ImageItemProps {
  image: Image;
  isFeatured: boolean;
  isSelected: boolean;
  onDelete: (id: string) => void;
  onToggleSelect: (id: string) => void;
}

export function ImageItem({
  image,
  isFeatured = false,
  isSelected = false,
  onDelete,
  onToggleSelect,
}: ImageItemProps) {
  const {
    setNodeRef,
    setActivatorNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: image.id });

  const moveStyle = {
    transform: CSS.Transform.toString(transform),
    transition,
    background: isSelected ? " #c45454 " : "#c49cbb",
  };

  function hasClassName(value: string) {
    return value.length > 0;
  }

  const cardClass = [
    "image-card",
    isFeatured ? "featured" : "",
    isSelected ? "selected" : "",
    isDragging ? "dragging" : "",
  ].filter(hasClassName).join(" ");

  function handleSelect() {
    onToggleSelect(image.id);
  }
  function handleDelete() {
    onDelete(image.id);
  }
  return (
    <>
      <div ref={setNodeRef} style={moveStyle} className={cardClass}>
        {isFeatured && (
          <span className="featured-tag" aria-label="Ilustracion destacada">
            <Star size={22} aria-hidden="true" />
          </span>
        )}

        <input
          type="checkbox"
          checked={isSelected}
          onChange={handleSelect}
          aria-label={`Seleccionar ${image.alt}`}
        />

        <img src={image.src} alt={image.alt} className="image-pic" />

        <button
          type="button"
          onClick={handleDelete}
          className="delete-btn"
          aria-label={`Eliminar ${image.alt}`}
        >
          <Trash2 size={22} aria-hidden="true" />
        </button>

        <button
          type="button"
          ref={setActivatorNodeRef}
          {...attributes}
          {...listeners}
          className="move-btn"
          aria-label={`Mover ${image.alt}`}
        >
          <Move size={22} aria-hidden="true" />
        </button>
      </div>
    </>
  );
}
