import { useSortable } from "@dnd-kit/sortable";
import type { Image } from "../types/image";
import { CSS } from "@dnd-kit/utilities";
import { Star, Trash2, Move } from "lucide-react";

interface ImageItemProps {
  image: Image,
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
    background: isSelected ? " #a46bc1 " : "#cdcaca",
  };

  function hasClassName(value: string) {
    return value.length > 0;
  }

  const cardClass = [
    "image-card",
    isFeatured ? "featured" : "",
    isSelected ? "selected" : "",
    isDragging ? "dragging" : "",
  ]
    .filter(hasClassName)
    .join(" ");

  function handleSelect() {
    onToggleSelect(image.id);
  }
  function handleDelete() {
    onDelete(image.id);
  }
  return (
    <>
     
    </>
  );
}
