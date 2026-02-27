import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { GlobalContext } from "../context/GlobalState";

const Checkout = () => {
  const { state, dispatch } = useContext(GlobalContext);
  const navigate = useNavigate();

  const placeOrder = () => {
    // capture order details
    const order = {
      items: state.cart,
      totalItems: state.totalItems,
      totalPrice: state.totalPrice,
      user: state.user,
    };
    dispatch({ type: "CLEAR_CART" });
    navigate("/summary", { state: order });
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Checkout</h2>
      {state.cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul>
            {state.cart.map((item) => (
              <li key={item.id} style={{ marginBottom: "0.5rem" }}>
                {item.name} x {item.quantity} - ${(item.price * item.quantity).toFixed(2)}
                <button
                  style={{ marginLeft: "1rem" }}
                  onClick={() => dispatch({ type: "REMOVE_FROM_CART", payload: { id: item.id } })}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
          <p>Total price: ${state.totalPrice.toFixed(2)}</p>
          <button onClick={placeOrder}>Place Order</button>
        </>
      )}
    </div>
  );
};

export default Checkout;
