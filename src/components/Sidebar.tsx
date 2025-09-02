import { NavLink } from "react-router-dom";
import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";

interface SidebarItem {
  label: string;
  route: string;
  children?: { label: string; route: string }[];
}

const items: SidebarItem[] = [
  { label: "Inicio", route: "/" },
  { label: "Three.js Demo", route: "/three" },
  { label: "Responsive Layouts", route: "/layouts" },
  { label: "Text-to-Speech", route: "/tts" },
  { label: "Figuras Geometricas", route: "/three_2" },
  {
    label: "Pruebas Unitarias",
    route: "/tests",
    children: [
      { label: "Tabla de Multiplicar", route: "/tests/multiplication-table" },
      { label: "Conversor de Unidades", route: "/tests/unit-converter" },
      { label: "Validador de Contraseñas", route: "/tests/password-validator" },
      { label: "Contador de Clics", route: "/tests/click-counter" },
      { label: "Lista de Tareas", route: "/tests/todo-list" },
    ],
  },
];

export default function Sidebar() {
  const [openMenus, setOpenMenus] = useState<{ [key: string]: boolean }>({});

  const toggleMenu = (route: string) => {
    setOpenMenus((prev) => ({ ...prev, [route]: !prev[route] }));
  };

  return (
    <aside className="hidden md:block w-full md:w-[240px] border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
      <div className="p-3 space-y-1">
        {items.map(({ label, route, children }) => (
          <div key={route}>
            {/* Elemento padre */}
            <div
              className="flex items-center justify-between rounded-lg px-3 py-2 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              onClick={() => children && toggleMenu(route)}
            >
              <NavLink
                to={route}
                className={({ isActive }) =>
                  `flex-1 text-left ${
                    isActive
                      ? "text-emerald-700 dark:text-emerald-300 font-semibold"
                      : ""
                  }`
                }
              >
                {label}
              </NavLink>
              {children &&
                (openMenus[route] ? (
                  <ChevronDown size={18} className="text-slate-500" />
                ) : (
                  <ChevronRight size={18} className="text-slate-500" />
                ))}
            </div>

            {/* Submenú desplegable */}
            {children && openMenus[route] && (
              <div className="ml-4 mt-1 space-y-1 border-l border-slate-200 dark:border-slate-700 pl-3">
                {children.map((child) => (
                  <NavLink
                    key={child.route}
                    to={child.route}
                    className={({ isActive }) =>
                      `block px-2 py-1 rounded-lg text-sm hover:bg-slate-50 dark:hover:bg-slate-800 ${
                        isActive
                          ? "bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 font-medium"
                          : "text-slate-600 dark:text-slate-400"
                      }`
                    }
                  >
                    {child.label}
                  </NavLink>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </aside>
  );
}
