import React from "react";
import { renderHook, act } from "@testing-library/react";
import { CartProvider, useCart } from "../context/CartContext";

const wrapper = ({ children }) => (
  <CartProvider>{children}</CartProvider>
);

test("adds item to cart", () => {
  const { result } = renderHook(() => useCart(), { wrapper });

  act(() => {
    result.current.addToCart({ id: 1, price: 10 });
  });

  expect(result.current.cart.length).toBe(1);
});