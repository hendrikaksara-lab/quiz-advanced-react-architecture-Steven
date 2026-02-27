import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GlobalContext } from "../context/GlobalState";

const Navbar = () => {
  const { state, dispatch } = useContext(GlobalContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch({ type: "LOGOUT" });
    dispatch({ type: "CLEAR_CART" });
    navigate("/login");
  };

  if (!state.isAuthenticated) return null;

  return (
    <nav style={{ padding: "1rem", borderBottom: "1px solid #ccc" }}>
      <span style={{ marginRight: "1rem" }}>User: {state.user}</span>
      <span style={{ marginRight: "1rem" }}>
        Cart items: {state.totalItems}
      </span>
      <Link to="/products" style={{ marginRight: "1rem" }}>
        Products
      </Link>
      <Link to="/checkout" style={{ marginRight: "1rem" }}>
        Checkout
      </Link>
      <button onClick={handleLogout}>Logout</button>
    </nav>
  );
};

export default Navbar;
