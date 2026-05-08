import React, { useState } from "react";
import Graph from "../Components/Graph";

const ZoomPaper = ({ setGraph , star}) => {

  return (
    <div
      className="fixed z-[1000] backdrop-blur bg-black/10 inset-0 flex items-center justify-center"
      onClick={() => setGraph(null)}
    >
      <div className="bg-white p-6 rounded w-[600px] h-[400px] relative overflow-auto">
        <button
          className="absolute top-2 right-2"
          onClick={() => setGraph(null)}
        >
          X
        </button>
        <h2 className="text-lg mb-4">
          
        </h2>

        <div className="w-full h-full flex items-center justify-center">
          <Graph star={star}/>
        </div>
      </div>
    </div>
  );
};

export default ZoomPaper;
