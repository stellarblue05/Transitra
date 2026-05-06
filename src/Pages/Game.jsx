import React, { useRef, useState } from "react";
import Paper from "../Components/Papers.jsx";
import Station from "../Components/Station.jsx";
import { DndContext } from "@dnd-kit/core";
import { restrictToParentElement } from "@dnd-kit/modifiers";

const Game = () => {
  const [paper, setPaper] = useState([
    { id: 1, x: 100, y: 100, z: 1 },
    { id: 2, x: 150, y: 120, z: 2 },
  ]);

  const handleDrop = (e) => {
    const { active, delta } = e;

    setPaper((prev) =>
      prev.map((p) =>
        p.id === active.id ? { ...p, x: p.x + delta.x, y: p.y + delta.y } : p,
      ),
    );
  };

  const bringToFront = (id) => {
  setPaper((prev) => {
    const maxZ = Math.max(...prev.map((p) => p.z));
    return prev.map((p) =>
      p.id === id ? { ...p, z: maxZ + 1 } : p
    );
  });
};

  const deskContainerRef = useRef(null);

  return (
    <div>
      <div className="h-screen w-screen flex flex-col">
        {/* WALL */}
        <div
          className="bg-black h-[55%] w-full grid grid-cols-[1fr_3fr_1fr] items-center"
          id="Wall"
        >
          <div id="leftWall" className="flex justify-center">
            <div id="clock">
              <p className="text-white">00:00</p>
            </div>
          </div>

          {/* WINDOW */}
          <div
            id="window"
            className="h-[80%] bg-teal-300 flex items-center justify-center rounded-sm"
          ></div>

          <div id="rightWall"></div>
        </div>
        {/* DESK */}

        <div
          ref={deskContainerRef}
          className="bg-purple-300 h-[45%] w-full flex flex-col"
          id="Desk"
        >
          {/*ITEMS*/}
          <div
            className="grid grid-cols-4 items-center h-[20%] bg-white relative gap-10"
            id="items"
          >
            <div id="Computer">
              <div className="p-10 h-20 w-20 bg-teal-200 absolute bottom-10"></div>
            </div>
            <div id="Printer">Printer</div>
            <div id="buttons">Buttons</div>
            <div id="bookcase">Bookcase</div>
          </div>

          {/* DESK SURFACE */}
          <DndContext
            modifiers={[restrictToParentElement]}
            onDragEnd={handleDrop}
          >
            <div className="h-full relative grid grid-cols-[1fr_3fr_1fr] items-center">
              <div id="rightDesk" className="h-full"></div>

              <div className="bg-white h-48 w-full rounded-lg"></div>

              <div id="leftDesk" className="h-full"></div>

              <div className="inset-0 absolute">
                  {paper.map((p) => (
                <Paper key={p.id} p={p} bringToFront={bringToFront} />
              ))}
              </div>

              
            </div>
          </DndContext>
        </div>
      </div>
    </div>
  );
};

export default Game;
