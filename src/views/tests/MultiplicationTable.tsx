import { useState } from "react";

export default function MultiplicationTable() {
  const [number, setNumber] = useState<number | null>(null);
  const [table, setTable] = useState<number[]>([]);

  const generateTable = () => {
    if (number !== null) {
      setTable(Array.from({ length: 10 }, (_, i) => (i + 1) * number));
    }
  };

  return (
    <div className="max-w-lg mx-auto p-6 bg-blue-100 shadow-lg rounded-xl">
      <h1 className="text-2xl font-bold text-blue-800 mb-4">Tabla de Multiplicar</h1>
      <div className="flex items-center gap-3 mb-4">
        <input
          type="number"
          className="border border-blue-300 rounded-lg px-3 py-2 w-1/2 focus:ring-2 focus:ring-blue-400 outline-none"
          placeholder="Ingresa un número"
          onChange={(e) => setNumber(Number(e.target.value))}
        />
        <button
          onClick={generateTable}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow transition-all"
        >
          Generar
        </button>
      </div>
      <ul className="bg-white rounded-lg shadow p-4 divide-y divide-blue-200">
        {table.map((result, index) => (
          <li key={index} className="py-1 text-blue-700">
            {number} × {index + 1} = <span className="font-semibold">{result}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
