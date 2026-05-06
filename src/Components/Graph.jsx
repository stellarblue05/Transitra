import React from "react";

const Graph = ({graphId, setGraphId}) => {
  return (
    <div className="fixed z-[1000] backdrop-blur bg-black/10 inset-0 flex items-center justify-center">
      <div className="bg-white p-6 rounded w-[600px] h-[400px] relative overflow-auto">
        <button
          className="absolute top-2 right-2"
          onClick={() => setGraphId(null)}
        >
          X
        </button>
        <h2 className="text-lg mb-4">Star #{graphId.id}</h2>

        <div className="w-full h-full flex items-center justify-center">
          <img
            src="https://cdn-useast1.kapwing.com/static/templates/crying-cat-meme-template-regular-096fc808.webp"
            alt="Graph"
          />
        </div>
      </div>
    </div>
  );
};

export default Graph;
