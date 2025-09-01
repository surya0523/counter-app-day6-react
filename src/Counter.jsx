// src/Counter.jsx
import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  const increase = () => setCount(count + 1);
  const decrease = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-red-100">
      <h1 className="text-4xl font-bold mb-6">Counter: {count}</h1>
      <div className="space-x-4">
        <button onClick={increase} className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600">Increase</button>
        <button onClick={decrease} className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600">Decrease</button>
        <button onClick={reset} className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">Reset</button>
      </div>
    </div>
  );
}

export default Counter;
