"use client"
import { useState } from "react";

export default function Home() {
  const [count, setCount] = useState(0);
  const [dark, setDark] = useState(false);

  return (
    <div className={`min-h-screen flex items-center justify-center ${ dark ? "bg-gray-900" : "bg-gray-300"}`}>
      
      <div className={`w-120 h-56 p-4 flex flex-col items-center justify-evenly border rounded-xl ${dark ? "bg-gray-700" : "bg-gray-200"}`}>

        <div className=" h-16 w-full px-4 flex items-center justify-end  rounded-lg text-gray-800 bg-gray-300">
            <h1 className=" text-3xl text-gray-700">
              {count}
            </h1>
        </div>

        <div className=" flex gap-3">

        <button className=" p-2 bg-gray-300 text-gray-700 rounded-lg"
        onClick={()=> {setCount(count + 1)}}>
          Increase
        </button>

        <button className=" p-2 bg-gray-300 text-gray-700 rounded-lg"
        onClick={()=>{setCount(count - 1)}}>
          Decrease
        </button>

        <button className=" p-2 bg-gray-300 text-gray-700 rounded-lg"
        onClick={()=>{setCount(count * 2)}}>
          Double
        </button>

        <button className=" p-2 bg-gray-300 text-gray-700 rounded-lg"
        onClick={()=>{setCount(0)}}>
          Reset
        </button>

        <button className=" p-2 self-end bg-gray-300 text-gray-700 rounded-lg"
      onClick={()=>{setDark(!dark)}}>
        Mode
      </button>

        </div>

      </div>

    </div>
  );
}
