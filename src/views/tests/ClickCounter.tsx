import { useState, useEffect } from "react";

export default function ClickCounter() {
  const [count, setCount] = useState<number>(() => {
    const saved = localStorage.getItem("clickCounter");
    return saved ? Number(saved) : 0;
  });

  useEffect(() => {
    localStorage.setItem("clickCounter", count.toString());
  }, [count]);

  return (
    <div className="max-w-md mx-auto p-6 bg-purple-100 shadow-lg rounded-xl text-center">
      <h1 className="text-2xl font-bold text-purple-800 mb-4">Contador de Clics</h1>
      <p className="text-lg text-purple-700 mb-3">Contador actual: <span className="font-semibold">{count}</span></p>
      <button
        onClick={() => setCount(count + 1)}
        className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg shadow transition-all"
      >
        Incrementar
      </button>
    </div>
  );
}
