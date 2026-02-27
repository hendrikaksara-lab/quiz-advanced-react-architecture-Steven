import React, { useContext } from "react";
import { useLocation } from "react-router-dom";
import { GlobalContext } from "../context/GlobalState";

const Summary = () => {
  const { state: globalState } = useContext(GlobalContext);
  const location = useLocation();
  const order = location.state || {};
  const user = order.user || globalState.user;
  const totalItems = order.totalItems || globalState.totalItems;
  const totalPrice = order.totalPrice || globalState.totalPrice;

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Order Summary</h2>
      <p>Thank you for your purchase, {user}!</p>
      <p>Total items: {totalItems}</p>
      <p>Total price: ${totalPrice.toFixed(2)}</p>
    </div>
  );
};

export default Summary;
