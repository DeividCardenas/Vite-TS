import { useState } from "react";

interface Task {
  id: number;
  text: string;
}

export default function TodoList() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [input, setInput] = useState("");

  const addTask = () => {
    if (input.trim() === "") return;
    setTasks([...tasks, { id: Date.now(), text: input }]);
    setInput("");
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="max-w-lg mx-auto p-6 bg-yellow-100 shadow-lg rounded-xl">
      <h1 className="text-2xl font-bold text-yellow-800 mb-4">Lista de Tareas</h1>
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          className="flex-1 border border-yellow-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-yellow-400 outline-none"
          placeholder="Nueva tarea"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          onClick={addTask}
          className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-lg shadow transition-all"
        >
          Agregar
        </button>
      </div>

      <ul className="bg-white rounded-lg shadow p-4 divide-y divide-yellow-200">
        {tasks.length === 0 ? (
          <p className="text-gray-500 text-center">No hay tareas.</p>
        ) : (
          tasks.map((task) => (
            <li
              key={task.id}
              className="flex justify-between items-center py-2 text-yellow-700"
            >
              <span>{task.text}</span>
              <button
                onClick={() => deleteTask(task.id)}
                className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded shadow"
              >
                Eliminar
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
