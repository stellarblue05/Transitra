import React from 'react';

const PC = ({setPC}) => {
    return (
    <div
      className="fixed z-[1000] backdrop-blur bg-black/10 inset-0 flex items-center justify-center"
      onClick={() => setPc(false)}
    >
      <div className="bg-white p-6 rounded w-[600px] h-[400px] relative overflow-auto">
        <button
          className="absolute top-2 right-2"
          onClick={() => setPC(false)}
        >
          X
        </button>
        <h2 className="text-lg mb-4">
          
        </h2>

    
      </div>
    </div>
    );
}

export default PC;
