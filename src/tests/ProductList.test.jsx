import React from "react";
import { render, screen } from "@testing-library/react";
import ProductList from "../components/ProductList";
import { CartProvider } from "../context/CartContext";

global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () =>
      Promise.resolve([{ id: 1, title: "Test Product", price: 10 }]),
  })
);

test("renders products from API", async () => {
  render(
    <CartProvider>
      <ProductList />
    </CartProvider>
  );

  expect(await screen.findByText("Test Product")).toBeInTheDocument();
});