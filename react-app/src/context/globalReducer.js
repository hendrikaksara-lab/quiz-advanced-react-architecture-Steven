export const initialState = {
  isAuthenticated: false,
  user: null, // will hold email
  cart: [], // array of {id, name, price, quantity}
  totalItems: 0,
  totalPrice: 0,
};

export function globalReducer(state, action) {
  switch (action.type) {
    case "LOGIN":
      return {
        ...state,
        isAuthenticated: true,
        user: action.payload.email,
      };
    case "LOGOUT":
      return {
        ...state,
        isAuthenticated: false,
        user: null,
      };
    case "ADD_TO_CART": {
      const item = action.payload;
      const existing = state.cart.find((c) => c.id === item.id);
      let newCart;
      if (existing) {
        // increment quantity
        newCart = state.cart.map((c) =>
          c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
        );
      } else {
        newCart = [...state.cart, { ...item, quantity: 1 }];
      }
      const totalItems = state.totalItems + 1;
      const totalPrice = state.totalPrice + item.price;
      return { ...state, cart: newCart, totalItems, totalPrice };
    }
    case "REMOVE_FROM_CART": {
      const id = action.payload.id;
      const existing = state.cart.find((c) => c.id === id);
      if (!existing) return state;
      let newCart;
      if (existing.quantity > 1) {
        newCart = state.cart.map((c) =>
          c.id === id ? { ...c, quantity: c.quantity - 1 } : c
        );
      } else {
        newCart = state.cart.filter((c) => c.id !== id);
      }
      const totalItems = state.totalItems - 1;
      const totalPrice = state.totalPrice - existing.price;
      return { ...state, cart: newCart, totalItems, totalPrice };
    }
    case "CLEAR_CART":
      return { ...state, cart: [], totalItems: 0, totalPrice: 0 };
    default:
      return state;
  }
}
