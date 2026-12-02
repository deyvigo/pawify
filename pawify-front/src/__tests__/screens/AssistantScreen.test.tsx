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

  const view = render(<AssistantScreen onProductPress={jest.fn()} />);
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

it("opens a suggested product and keeps the conversation available", async () => {
  jest.mocked(api.post).mockResolvedValueOnce({
    message: "Encontré este producto.",
    products: [{
      id: 1,
      name: "Fórmula Puppy",
      description: "Alimento para cachorro",
      price: 20,
      images: [{ id: 2, url: "https://example.com/second.jpg" }, { id: 1, url: "https://example.com/first.jpg" }],
      brand: { id: 1, name: "Pawify" },
      category: { id: 1, name: "Alimentación" },
      sub_category: { id: 1, name: "Croquetas" },
      sold_count: 3,
      stock: 5,
      share_code: "puppy",
      active: true,
      review_count: 0,
      rating: 4,
      created_at: "2026-01-01T00:00:00",
    }],
    categories: [],
  });
  const onProductPress = jest.fn();
  const view = render(<AssistantScreen onProductPress={onProductPress} />);
  const input = view.getByLabelText("Consulta para el asistente");

  fireEvent.changeText(input, "alimento para cachorro");
  await act(async () => {
    fireEvent.press(view.getByRole("button", { name: "Enviar" }));
  });

  fireEvent.press(view.getByRole("button", { name: "Ver detalle de Fórmula Puppy" }));

  expect(onProductPress).toHaveBeenCalledWith(expect.objectContaining({
    productId: 1,
    name: "Fórmula Puppy",
    image: "https://example.com/first.jpg",
    images: ["https://example.com/first.jpg", "https://example.com/second.jpg"],
  }));
  expect(view.getByText("alimento para cachorro")).toBeTruthy();
  expect(view.getByText("Fórmula Puppy")).toBeTruthy();
});
