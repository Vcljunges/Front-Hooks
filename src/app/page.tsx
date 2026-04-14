'use client'
import { useState } from "react"

export default function Home() {
  const [count, setCount] = useState(0);

  function handleAdd() {
    setCount(count + 1);
  }

  function handleSubtract() {
    setCount(count - 1);
  }

  function handleAdd100() {
    setCount(count + 100);
  }

  function handleSubtract100() {
    setCount(count - 100);
  }

  function handleMultiply2() {
    setCount(count * 2);
  }

  function handleDivide2() {
    setCount(count / 2);
  }

  function handleReset() {
    setCount(0);
  }

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1 className="text-9xl">{count}</h1>
      <div className="flex gap-2">
        <button className="bg-blue-500 rounded-full p-2" onClick={handleAdd}>+1</button>
        <button className="bg-blue-500 rounded-full p-2 disabled:opacity-50 disabled:cursor-not-allowed" onClick={handleSubtract} disabled={count <= 0 || count < 1}>-1</button>
        <button className="bg-blue-500 rounded-full p-2" onClick={handleAdd100}>+100</button>
        <button className="bg-blue-500 rounded-full p-2 disabled:opacity-50 disabled:cursor-not-allowed" onClick={handleSubtract100} disabled={count <= 0 || count < 1}>-100</button>
        <button className="bg-blue-500 rounded-full p-2" onClick={handleMultiply2}>*2</button>
        <button className="bg-blue-500 rounded-full p-2 disabled:opacity-50 disabled:cursor-not-allowed" onClick={handleDivide2}>/2</button>
        <button className="bg-blue-500 rounded-full p-2" onClick={handleReset}>Reset</button>
      </div>
    </div>
  );
}
