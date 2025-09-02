import { useState } from "react";

export default function PasswordValidator() {
  const [password, setPassword] = useState("");

  const requirements = [
    { label: "Al menos 8 caracteres", valid: password.length >= 8 },
    { label: "Contiene un número", valid: /\d/.test(password) },
    { label: "Contiene una letra mayúscula", valid: /[A-Z]/.test(password) },
  ];

  const isValid = requirements.every((req) => req.valid);

  return (
    <div className="max-w-md mx-auto p-6 bg-pink-100 shadow-lg rounded-xl">
      <h1 className="text-2xl font-bold text-pink-800 mb-4">Validador de Contraseñas</h1>
      <input
        type="password"
        className="border border-pink-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-pink-400 outline-none"
        placeholder="Escribe tu contraseña"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <ul className="mt-4 space-y-2">
        {requirements.map((req, index) => (
          <li
            key={index}
            className={`px-3 py-2 rounded-lg ${
              req.valid ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
            }`}
          >
            {req.label}
          </li>
        ))}
      </ul>

      {isValid && (
        <p className="mt-4 text-green-700 font-bold text-center">
          ¡Contraseña válida!
        </p>
      )}
    </div>
  );
}
