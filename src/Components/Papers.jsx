import { useDraggable } from "@dnd-kit/core";
import React from "react";
import Graph from "./Graph.jsx";

function Paper({ p, star, bringToFront, onOpen ,}) {
  const { setNodeRef, listeners, attributes, transform, isDragging } =
    useDraggable({ id: p.id });

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      onDoubleClick={onOpen}
      className="w-[200px] h-[150px] bg-yellow-300 border cursor-grab absolute select-none active:cursor-grabbing"
      style={{
        left: p.x,
        top: p.y,
        transform: transform
          ? `translate(${transform.x}px, ${transform.y}px)`
          : undefined,
        zIndex: isDragging ? 999 : p.z,
        boxShadow: isDragging
          ? "6px 9px 15px rgba(0,0,0,0.3)"
          : "1px 1px 5px rgba(0,0,0,0.1)",
      }}
      onMouseDown={() => bringToFront(p.id)}
    >
      {star?.name || null}
    </div>
  );
}

export default Paper;
