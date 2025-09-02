import { render, screen, fireEvent } from "@testing-library/react";
import PasswordValidator from "../PasswordValidator";

describe("PasswordValidator", () => {
  test("valida los requisitos de contraseña", () => {
    render(<PasswordValidator />);

    const input = screen.getByPlaceholderText(/escribe tu contraseña/i);

    // Contraseña corta
    fireEvent.change(input, { target: { value: "hola" } });
    expect(screen.getByText(/al menos 8 caracteres/i)).toBeInTheDocument();

    // Contraseña válida
    fireEvent.change(input, { target: { value: "Hola1234" } });
    expect(screen.getByText(/contraseña válida/i)).toBeInTheDocument();
  });
});
