import React, { useRef, useState, useEffect, Children } from "react";
import Paper from "../Components/Papers.jsx";
import Graph from "../Components/Graph.jsx";
import NPC from "../Components/NPC.jsx";
import ZoomPaper from "../Object/ZoomPaper.jsx";
import PC from "../Object/PC.jsx"

import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { restrictToParentElement } from "@dnd-kit/modifiers";

const Game = () => {
  //Graph = Zoom paper open/close
  const [graph, setGraph] = useState(null);


  const [score, setScore] = useState(0);
  const [isPrinting, setIsPrinting] = useState(false);
  const [paper, setPaper] = useState([]);
  const [response, setResponse] = useState(null);
  const [streak, setStreak] = useState(0);
  const [npc, setNpc] = useState(null);
  const [time, setTime] = useState(0);

  const [star, setStar] = useState(null);
  const [loading, setLoading] = useState(false);

  const [PC, setPC] = useState(false);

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

  /*
  function CheckAnswer(answer) {
    if (!star || isPrinting) return;

    setIsPrinting(true);

    const correct = answer === currentStar.correct;
    setResponse(correct ? "correct" : "wrong");

    setScore((prev) => (correct ? prev + 1 : Math.max(0, prev - 1)));
    setStreak((prev) => (correct ? prev + 1 : 0));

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
    */

  function handleButton(ans) {
    if (!star) return;
    fetchRandomStar();
  }
  async function fetchRandomStar() {
    setLoading(true);

    try {
      const res = await fetch("http://localhost:8000/random-star");

      const data = await res.json();

      setStar(data);

      setPaper((prev) => [
        {
          id: Date.now(),
          x: 200,
          y: 100,
          z: prev.length + 1,
          starData: data,
          type: "raw"
        },
        {
          id: Date.now() + 1,
          x: 240,
          y: 140,
          z: prev.length + 2,
          starData: data,
          type: "fold"
        },
      ]);
    } catch (e) {
      console.error("Error fetching star:", e);
    }

    setLoading(false);
  }


  function spawnNPC() {
    const rect = windowRef.current.getBoundingClientRect();

    setNpc({
      id: Date.now(),
      stage: "walk",
      x: 0,
      y: rect.height * 0.4,
      data: {
        correct: Math.random() > 0.5,
      },
    });
  }

  useEffect(() => {
    if (npc === null) {
      const t = setTimeout(() => {
        spawnNPC();
      }, 500);

      return () => clearTimeout(t);
    }
  }, [npc]);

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

  //Run on start (temporary)
  useEffect(() => {
    fetchRandomStar();
  }, []);

  useEffect(() => {
    let interval;

    if (loading) {
      interval = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [loading]);

  useEffect(() => {
    console.log(paper);
    console.log(graph);
  }, [paper])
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
              <NPC
                npc={npc}
                setNpc={setNpc}
                windowRef={windowRef}
                spawnNPC={spawnNPC}
              />
            )}
            {loading &&<> <p className="z-100 text-2xl text-white">Loading</p>
            <p className="z-100">{time}</p></>
            }
          </div>

          <div id="rightWall"></div>
        </div>
        {/* DESK */}

        <div
          ref={deskContainerRef}
          className="bg-orange-800 h-[45%] w-full flex flex-col border-3 border-orange-900"
          id="Desk"
        >
          {/*ITEMS*/}
          <div
            className="flex items-end h-[20%] bg-white relative "
            id="items"
          >
            <div id="Computer" className="w-2/6 max-w-[200px] relative">
              <img src="/img/PC-1.png" alt="" className="inset-0 w-full" style={{imageRendering: "pixelated"}}/>
              <button className="absolute inset-0 w-full h-full cursor-pointer"> yo </button>
            </div>
            {/* PRINTER */}
            <div
              id="Printer"
              ref={printerRef}
              className="w-2/6 max-w-[200px]"
            >
              {
                loading || isPrinting ? 
                <img src="/img/Printer-On-1.png" className="inset-0 w-full" style={{imageRendering: "pixelated"}}/>: 
                <img src="/img/Printer-Off-1.png" className="inset-0 w-full" style={{imageRendering: "pixelated"}}/>
              }
            </div>
            <div id="buttons">
              <div className="inset-0 bg-gray-100 h-20 w-30 flex items-center justify-around">
                {isPrinting || loading ? (
                  ""
                ) : (
                  <>
                    <button
                      className="bg-green-500 p-5 h-[50px] w-[50px] flex items-center justify-center rounded-full"
                      onClick={() => {
                        handleButton(true);
                      }}
                      disabled={!star || isPrinting || loading}
                    >
                      yup!
                    </button>
                    <button
                      className="bg-red-500 p-5 h-[50px] w-[50px] flex items-center justify-center rounded-full"
                      onClick={() => {
                        handleButton(false);
                      }}
                      disabled={!star || isPrinting || loading}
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
                    star={p.starData}
                    key={p.id}
                    graphType={p.graphType}
                    p={p}
                    bringToFront={bringToFront}
                    onOpen={() => setGraph(p)}
                  />
                ))}
              </div>
            </div>
          </DndContext>
        </div>
      </div>

      {graph && <ZoomPaper setGraph={setGraph} star={star} />}
      {PC && <PC/>}
    </div>
  );
};

export default Game;
