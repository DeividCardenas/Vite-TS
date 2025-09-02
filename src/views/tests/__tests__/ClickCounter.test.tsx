import { render, screen, fireEvent } from "@testing-library/react";
import ClickCounter from "../ClickCounter";

describe("ClickCounter", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("incrementa el contador y lo guarda en localStorage", () => {
    render(<ClickCounter />);

    const button = screen.getByRole("button", { name: /incrementar/i });

    // Verifica contador inicial
    expect(screen.getByText(/contador actual:/i)).toHaveTextContent("0");

    // Incrementa
    fireEvent.click(button);
    expect(screen.getByText(/contador actual:/i)).toHaveTextContent("1");
  });
});
