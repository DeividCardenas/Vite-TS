import { render, screen } from "@testing-library/react";
import { vi } from "vitest";
import Navbar from "./Navbar";

// Limpia los mocks antes de cada prueba
beforeEach(() => {
  vi.clearAllMocks();
});

// --- Pruebas de renderizado ---
describe("Navbar - Renderizado", () => {
  test("renderiza el título principal 'UCC : Prácticas Desarrollo Multimedia'", () => {
    render(<Navbar />);
    expect(
      screen.getByText(/UCC : Prácticas Desarrollo Multimedia/i)
    ).toBeInTheDocument();
  });

  test("renderiza el botón con el texto 'Tema'", () => {
    render(<Navbar />);
    expect(
      screen.getByRole("button", { name: /tema/i })
    ).toBeInTheDocument();
  });
});
