import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import "./App.css";

export default function App() {
  return (
    <div className="container">
      <h1>Shopping Cart</h1>
      <div className="layout">
        <ProductList />
        <Cart />
      </div>
    </div>
  );
}