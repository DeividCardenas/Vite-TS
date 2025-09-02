import { Link } from "react-router-dom";

export default function TestsHomeView() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Pruebas Unitarias</h1>
      <ul className="space-y-2">
        <li><Link className="text-blue-500" to="/tests/multiplication">Tabla de Multiplicar</Link></li>
        <li><Link className="text-blue-500" to="/tests/converter">Conversor de Unidades</Link></li>
        <li><Link className="text-blue-500" to="/tests/password">Validador de Contraseñas</Link></li>
        <li><Link className="text-blue-500" to="/tests/counter">Contador con LocalStorage</Link></li>
        <li><Link className="text-blue-500" to="/tests/todo">Lista de Tareas</Link></li>
      </ul>
    </div>
  );
}
