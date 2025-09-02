import { render, screen, fireEvent } from "@testing-library/react";
import PasswordValidator from "../PasswordValidator";

describe("PasswordValidator", () => {
  test("valida los requisitos de contraseña", () => {
    render(<PasswordValidator />);

    const input = screen.getByPlaceholderText(/escribe tu contraseña/i);

    // Caso 1: contraseña corta
    fireEvent.change(input, { target: { value: "hola" } });
    expect(screen.getByText(/al menos 8 caracteres/i)).toHaveClass(
      "bg-red-100"
    );

    // Caso 2: contraseña que cumple los requisitos
    fireEvent.change(input, { target: { value: "Hola1234" } });

    // Validar que ahora todos los requisitos estén en verde
    expect(screen.getByText(/al menos 8 caracteres/i)).toHaveClass(
      "bg-green-100"
    );
    expect(screen.getByText(/contiene un número/i)).toHaveClass("bg-green-100");
    expect(screen.getByText(/contiene una letra mayúscula/i)).toHaveClass(
      "bg-green-100"
    );
  });
});
