import React from "react";
import { Link } from 'react-router-dom'

const Menu = () => {
  return (
    <div>
      <div
        className="w-screen h-screen bg-black flex flex-col flex-auto"
      >
        <div className="text-white w-screen h-32 flex justify-center items-center text-6xl font-bold" style={{fontFamily: "Space Grotesk, Arial, monospace"}}>
            <h1>TRANSITRA</h1>
        </div>
        <div className="overflow-hidden flex w-screen h-4/6 flex-col flex-auto justify-center items-center gap-10" >
            <button className="h-20 w-60 text-white font-bold flex-1 max-h-10 rounded  hover:border-y-1 hover:text-teal-300 transition hover:backdrop-blur" >
                <Link to='/Game'>Enter</Link>
            </button>
            <button className="h-20 w-60 text-white font-bold flex-1 max-h-10 rounded  hover:border-y-1 hover:text-teal-300 transition hover:backdrop-blur">
                <p>Option</p>
            </button>
            <button className="h-20 w-60 text-white font-bold flex-1 max-h-10 rounded  hover:border-y-1 hover:text-teal-300 transition hover:backdrop-blur">
                <p>Credits</p>
            </button>
        </div>
      </div>
    </div>
  );
};

export default Menu;
