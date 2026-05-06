import React, { useRef, useState, useEffect } from "react";
import Paper from "../Components/Papers.jsx";
import Graph from "../Components/Graph.jsx";
import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { restrictToParentElement } from "@dnd-kit/modifiers";

const Game = () => {
  const [graphId, setGraphId] = useState(null);
  const [score, setScore] = useState(0);
  const [isPrinting, setIsPrinting] = useState(false);
  const [paper, setPaper] = useState([]);
  const [response, setResponse] = useState(null);
  const [streak, setStreak] = useState(0);
  const [npc, setNpc] = useState(null);
  const [currentStar, setCurrentStar] = useState(null);

  const printerRef = useRef(null);
  const deskContainerRef = useRef(null);
  const windowRef = useRef(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
  );

  function generateStar() {
    if (isPrinting) return;
    setIsPrinting(true);

    const starId = Date.now();
    const correct = Math.random() > 0.5;

    setCurrentStar({ starId, correct });

    const printerPosition = printerRef.current.getBoundingClientRect();
    const deskoffset = deskContainerRef.current.getBoundingClientRect();

    const newPaper = Array.from({ length: 3 }).map((_, i) => ({
      id: `${starId}-#${i}`,
      x: printerPosition.x - deskoffset.x + i * 10,
      y: printerPosition.y - deskoffset.y + i * 10 - 40,
      z: i,
      starId: starId,
      variant: i,
    }));

    setPaper([]);

    setPaper(newPaper);
    setIsPrinting(false);
  }

  function CheckAnswer(answer) {
    if (!currentStar || isPrinting) return;

    setIsPrinting(true);

    const correct = answer === currentStar.correct;
    setResponse(answer === currentStar.correct ? "correct" : "wrong");
    setScore((prev) => (correct ? prev + 1 : Math.max(0, prev - 1)));
    setStreak((prev) => (answer === currentStar.correct ? prev + 1 : 0));

    setNpc((prev) => {
      if (!prev) return null;
      return { ...prev, stage: "leave" };
    });

    setTimeout(() => {
      setResponse(null);
      generateStar();
      setIsPrinting(false);
    }, 700);
  }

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
      const maxZ = Math.max(0, ...prev.map((p) => p.z));
      return prev.map((p) => (p.id === id ? { ...p, z: maxZ + 1 } : p));
    });
  };

  function spawnNPC() {
    const rect = windowRef.current.getBoundingClientRect();

    setNpc({
      id: Date.now(),
      stage: "walk",
      x: -80,
      y: rect.height * 0.4,
      data: {
        correct: Math.random() > 0.5,
      },
    });
  }

  function updateNpc(npc) {
    if (!npc) return null;

    const next = { ...npc };

    const speed = 3;

    if (npc.stage === "walk") {
      next.x += speed;
      if (next.x >= 200) next.stage = "wait";
    }

    if (npc.stage === "wait") {
      next.stage = "talk";
    }

    if (npc.stage === "talk") {
      //FISH
    }

    if (npc.stage === "leave") {
      next.x += speed;
      if (next.x > 600) return null;
    }

    return next;
  }



  useEffect(() => {
    let frame;

    const tick = () => {
      setNpc((prev) => updateNpc(prev));
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    console.log("NPC:", npc);
    if (npc === null) {
      const t = setTimeout(() => {
        spawnNPC();
      }, 500);

      return () => clearTimeout(t);
    }
  }, [npc]);

  //Run on start (temporary)
  useEffect(() => {
    generateStar();
    spawnNPC();
  }, []);

  return (
    <div className={`overflow-hidden `}>
      <div className="h-screen w-screen flex flex-col">
        {/* WALL */}
        <div
          className="bg-black h-[55%] w-full grid grid-cols-[1fr_3fr_1fr] items-center"
          id="Wall"
        >
          <div id="leftWall" className="flex justify-center flex-col">
            <div id="clock">
              <p className="text-white">{score}</p>
            </div>
            <div className="text-white">
              <p>Streak: {streak}</p>
            </div>
            {response && (
              <div className="text-white">
                {response === "correct" ? "✔" : "✖"}
              </div>
            )}
          </div>

          {/* WINDOW */}
          <div
            id="window"
            ref={windowRef}
            className="h-[80%] bg-teal-300 flex items-center justify-center relative rounded-sm overflow-hidden"
          >
            {npc && (
              <div
                className="absolute pointer-events-none"
                style={{ left: npc.x, top: npc.y }}
              >
                <div className="w-16 h-16 bg-blue-400 rounded" />
              </div>
            )}
          </div>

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
            {/* PRINTER */}
            <div
              id="Printer"
              ref={printerRef}
              className={`${isPrinting ? "bg-gray-400 animate-bounce" : "bg-gray-200"}`}
            >
              Printer
            </div>
            <div id="buttons">
              <div className="inset-0 bg-gray-100 h-20 w-30 flex items-center justify-around">
                {isPrinting ? (
                  ""
                ) : (
                  <>
                    <button
                      className="bg-green-500 p-5 h-[50px] w-[50px] flex items-center justify-center rounded-full"
                      onClick={() => {
                        CheckAnswer(true);
                      }}
                      disabled={!currentStar || isPrinting}
                    >
                      yup!
                    </button>
                    <button
                      className="bg-red-500 p-5 h-[50px] w-[50px] flex items-center justify-center rounded-full"
                      onClick={() => {
                        CheckAnswer(false);
                      }}
                      disabled={!currentStar || isPrinting}
                    >
                      nah
                    </button>
                  </>
                )}
              </div>
            </div>
            <div id="bookcase">Bookcase</div>
          </div>

          {/* DESK SURFACE */}
          <DndContext
            modifiers={[restrictToParentElement]}
            onDragEnd={handleDrop}
            sensors={sensors}
          >
            <div className="h-full relative grid grid-cols-[1fr_3fr_1fr] items-center">
              <div id="rightDesk" className="h-full"></div>

              <div className="bg-white h-48 w-full rounded-lg"></div>

              <div id="leftDesk" className="h-full"></div>

              <div className="absolute inset-0">
                {paper.map((p) => (
                  <Paper
                    key={p.id}
                    p={p}
                    bringToFront={bringToFront}
                    onOpen={() => setGraphId(p)}
                  />
                ))}
              </div>
            </div>
          </DndContext>
        </div>
      </div>

      {graphId && <Graph setGraphId={setGraphId} graphId={graphId} />}
    </div>
  );
};

export default Game;
