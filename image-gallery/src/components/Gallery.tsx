import { inicialImages, type Image } from "../types/image";
import { ImageItem } from "./ImageItem.tsx";
import { useState } from "react";
import {
  DndContext,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";

import {
  SortableContext,
  rectSortingStrategy,
  sortableKeyboardCoordinates,
  arrayMove,
} from "@dnd-kit/sortable";


export function Gallery() {
  const [images, setImages] = useState<Image[]>(inicialImages);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set());

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  function handleToggleSelect(id: string) {
    setSelectedIds((prev) => {
        const next = new Set(prev);
        if (next.has(id)){
            next.delete(id)
        } else {
            next.add(id)
        }
        return next
        } 
    ) 
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    setImages((prev) => {
      const oldIndex = prev.findIndex((img) => img.id === active.id);
      const newIndex = prev.findIndex((img) => img.id === over.id);
      if (oldIndex === -1 || newIndex === -1) return prev;
      return arrayMove(prev, oldIndex, newIndex);
    });
  }

  function handleDelete(id: string) {
    setImages((prev) => prev.filter((img) => img.id !== id));
    setSelectedIds((prev) => {
        const next = new Set((prev));
        next.delete(id)
        return next 
    });
  }

  function handleDeleteSelect() {
    if (selectedIds.size === 0) return;

    const confirmed = window.confirm(
      `¿Eliminar ${selectedIds.size} ilustraciones seleccionadas?`,
    );
    if (!confirmed) return;

    setImages((prev) => prev.filter((img) => !selectedIds.has(img.id)));
    setSelectedIds(new Set());
  }

  return (
    <>
       {selectedIds.size > 0 && (
        <button 
        type="button"
        className="delete-selected-btn"
        onClick={handleDeleteSelect} 
        >
            Eliminar seleccionadas ({selectedIds.size})
        </button>
       )}
      <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
        <SortableContext
          items={images.map((img) => img.id)}
          strategy={rectSortingStrategy}
        >
          <div className="gallery-grid">
            {images.map((image, index) => (
              <ImageItem
                key={image.id}
                image={image}
                isFeatured={index === 0}
                isSelected={selectedIds.has(image.id)}
                onDelete={handleDelete}
                onToggleSelect={handleToggleSelect}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </>
  );
}
