import { render, screen, fireEvent } from "@testing-library/react";
import UnitConverter from "../UnitConverter";

describe("UnitConverter", () => {
  test("convierte correctamente Celsius a Fahrenheit", () => {
    render(<UnitConverter />);

    const inputCelsius = screen.getByPlaceholderText(/celsius/i);
    const button = screen.getByText(/convertir/i);

    fireEvent.change(inputCelsius, { target: { value: "0" } });
    fireEvent.click(button);

    // Verifica que el valor de salida sea correcto
    expect(screen.getByDisplayValue("32")).toBeInTheDocument();
  });
});
