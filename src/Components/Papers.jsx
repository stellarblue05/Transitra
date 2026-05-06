import { useDraggable } from "@dnd-kit/core";
import React from "react";

function Paper({ p , bringToFront}) {
  const { setNodeRef, listeners, attributes, transform, isDragging } =
    useDraggable({ id: p.id });

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className="p-6 bg-yellow-300 border cursor-move absolute select-none"
      style={{
        left: p.x,
        top: p.y,
        transform: transform
          ? `translate(${transform.x}px, ${transform.y}px)`
          : undefined,
          zIndex: isDragging ? 999 : p.z,
        boxShadow: isDragging
          ? "3px 3px 6px rgba(0,0,0,0.4)"
          : "none",
      }}
      onMouseDown={() => bringToFront(p.id)}
    >
      Paper {p.id}
    </div>
  );
}

export default Paper;