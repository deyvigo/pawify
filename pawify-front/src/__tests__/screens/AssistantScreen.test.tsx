import React from "react";
import { expect, it, jest } from "@jest/globals";
import { act, fireEvent, render } from "@testing-library/react-native";
import { AssistantScreen } from "../../screens/AssistantScreen";
import { api } from "../../services/api";

jest.mock("../../services/api");

it("shows recommendations and keeps earlier messages when a new query has no matches", async () => {
  const post = jest.mocked(api.post);
  post
    .mockResolvedValueOnce({
      message: "Encontré estos productos disponibles.",
      products: [{ id: 1, name: "Fórmula Puppy", price: 20, images: [] }],
      categories: [],
    })
    .mockResolvedValueOnce({
      message: "No encontré productos relacionados.",
      products: [],
      categories: ["Alimentación", "Juguetes"],
    });

  const view = render(<AssistantScreen />);
  const input = view.getByLabelText("Consulta para el asistente");
  fireEvent.changeText(input, "alimento para cachorro");
  await act(async () => {
    fireEvent.press(view.getByRole("button", { name: "Enviar" }));
  });

  expect(view.getByText("Fórmula Puppy")).toBeTruthy();
  expect(post).toHaveBeenCalledWith("/assistant/recommendations", {
    message: "alimento para cachorro",
  });

  fireEvent.changeText(input, "producto inexistente");
  await act(async () => {
    fireEvent.press(view.getByRole("button", { name: "Enviar" }));
  });

  expect(view.getByText("No encontré productos relacionados.")).toBeTruthy();
  expect(view.getByText("Alimentación · Juguetes")).toBeTruthy();
  expect(view.getByText("Fórmula Puppy")).toBeTruthy();
});
