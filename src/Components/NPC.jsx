import React, { useEffect } from "react";

const NPC = ({ npc, setNpc, windowRef , spawnNPC}) => {
  function updateNpc(npc) {
    if (!npc) return null;
    const rect = windowRef.current.getBoundingClientRect();

    const next = { ...npc };

    const speed = rect.width / 32;

    if (npc.stage === "walk") {
      next.x += speed;
      if (next.x >= rect.width / 2) next.stage = "wait";
    }

    if (npc.stage === "wait") {
      next.stage = "talk";
    }

    if (npc.stage === "talk") {
      //FISH
    }

    if (npc.stage === "leave") {
      next.x += speed;
      if (next.x > rect.width) return null;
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


  if (!npc) return null;

  return (
    <div>
      <div
        className="absolute pointer-events-none"
        style={{ left: npc.x, top: npc.y }}
      >
        <div className="w-16 h-16 bg-blue-400 rounded" />
      </div>
    </div>
  );
};

export default NPC;
