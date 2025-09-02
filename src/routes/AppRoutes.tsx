import { Routes, Route } from "react-router-dom";
import Layout from "../components/Layout";

// Views existentes
import HomePage from "../views/HomePage";
import ThreeDemoView from "../views/ThreeDemoView";
import LayoutsView from "../views/LayoutsView";
import SpeechDemoView from "../views/SpeechDemoView";
import GeometryExplorer from "../views/GeometryExplorer";
import SettingsView from "../views/SettingsView";
import TestsHomeView from "../views/TestsHomeView";

// Nuevas vistas para pruebas (en carpeta tests)
import MultiplicationTable from "../views/tests/MultiplicationTable";
import UnitConverter from "../views/tests/UnitConverter";
import PasswordValidator from "../views/tests/PasswordValidator";
import ClickCounter from "../views/tests/ClickCounter";
import TodoList from "../views/tests/TodoList";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        {/* Rutas existentes */}
        <Route index element={<HomePage />} />
        <Route path="three" element={<ThreeDemoView />} />
        <Route path="layouts" element={<LayoutsView />} />
        <Route path="tts" element={<SpeechDemoView />} />
        <Route path="three_2" element={<GeometryExplorer />} />
        <Route path="settings" element={<SettingsView />} />
        <Route path="tests" element={<TestsHomeView />} />

        {/* Rutas de pruebas */}
        <Route path="tests/multiplication-table" element={<MultiplicationTable />} />
        <Route path="tests/unit-converter" element={<UnitConverter />} />
        <Route path="tests/password-validator" element={<PasswordValidator />} />
        <Route path="tests/click-counter" element={<ClickCounter />} />
        <Route path="tests/todo-list" element={<TodoList />} />
      </Route>
    </Routes>
  );
}
