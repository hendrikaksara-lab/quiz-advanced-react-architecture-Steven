import React, { useContext } from "react";
import { GlobalContext } from "../context/GlobalState";

const productList = [
  { id: 1, name: "Widget A", price: 19.99 },
  { id: 2, name: "Widget B", price: 29.99 },
  { id: 3, name: "Gadget C", price: 9.99 },
  { id: 4, name: "Gizmo D", price: 49.99 },
];

const Products = () => {
  const { dispatch } = useContext(GlobalContext);

  const addToCart = (product) => {
    dispatch({ type: "ADD_TO_CART", payload: product });
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Products</h2>
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
        {productList.map((prod) => (
          <div
            key={prod.id}
            style={{ border: "1px solid #ccc", padding: "1rem" }}
          >
            <h3>{prod.name}</h3>
            <p>${prod.price.toFixed(2)}</p>
            <button onClick={() => addToCart(prod)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
