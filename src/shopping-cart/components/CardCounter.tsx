"use client";
import { useState } from "react";

interface Props {
  value: number;
}

export const CardCounter = ({ value }: Props) => {
  const [count, setCount] = useState(value);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  return (
    <>
      <span className="text-9xl">{count}</span>
      <div className="flex">
        <button
          type="button"
          onClick={decrement}
          className="flex items-center justify-center p-2 rounded-xl bg-gray-900 text-white hover:bg-gray-600 transition-all w-[100] mr-2"
        >
          -1
        </button>
        <button
          onClick={increment}
          type="button"
          className="flex items-center justify-center p-2 rounded-xl bg-gray-900 text-white hover:bg-gray-600 transition-all w-[100] mr-2"
        >
          +1
        </button>
      </div>
    </>
  );
};
