import React, { createContext, useReducer } from "react";
import { globalReducer, initialState } from "./globalReducer";

export const GlobalContext = createContext();

export const GlobalProvider = ({ children }) => {
  const [state, dispatch] = useReducer(globalReducer, initialState, (init) => {
    // load from localStorage if present
    try {
      const persisted = localStorage.getItem("globalState");
      return persisted ? JSON.parse(persisted) : init;
    } catch {
      return init;
    }
  });

  // persist on change
  React.useEffect(() => {
    localStorage.setItem("globalState", JSON.stringify(state));
  }, [state]);

  return (
    <GlobalContext.Provider value={{ state, dispatch }}>
      {children}
    </GlobalContext.Provider>
  );
};
