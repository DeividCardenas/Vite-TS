import { render, screen, fireEvent } from "@testing-library/react";
import TodoList from "../TodoList";

describe("TodoList", () => {
  test("agrega y elimina tareas correctamente", () => {
    render(<TodoList />);

    const input = screen.getByPlaceholderText(/nueva tarea/i);
    const button = screen.getByText(/agregar/i);

    // Agregar tarea
    fireEvent.change(input, { target: { value: "Aprender React" } });
    fireEvent.click(button);
    expect(screen.getByText(/aprender react/i)).toBeInTheDocument();

    // Eliminar tarea
    const deleteButton = screen.getByRole("button", { name: /eliminar/i });
    fireEvent.click(deleteButton);
    expect(screen.queryByText(/aprender react/i)).not.toBeInTheDocument();
  });
});
