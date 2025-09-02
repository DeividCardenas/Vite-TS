import { useState } from "react";

export default function UnitConverter() {
  const [celsius, setCelsius] = useState<number>(0);
  const [fahrenheit, setFahrenheit] = useState<number>(32);

  const convert = () => {
    setFahrenheit(celsius * 1.8 + 32);
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-green-100 shadow-lg rounded-xl">
      <h1 className="text-2xl font-bold text-green-800 mb-4">Conversor Celsius a Fahrenheit</h1>
      <div className="flex items-center gap-3 mb-4">
        <input
          type="number"
          className="border border-green-300 rounded-lg px-3 py-2 w-1/2 focus:ring-2 focus:ring-green-400 outline-none"
          placeholder="Celsius"
          onChange={(e) => setCelsius(Number(e.target.value))}
        />
        <button
          onClick={convert}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg shadow transition-all"
        >
          Convertir
        </button>
      </div>
      <input
        type="text"
        className="border border-green-300 rounded-lg px-3 py-2 w-full text-center bg-white shadow"
        value={fahrenheit}
        readOnly
      />
    </div>
  );
}
