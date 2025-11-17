import React, { createContext, useState } from "react";
import Storage from "./Storage.json";
import Router from "./Router";

export let MyContext = createContext();

const Context = () => {
  let [data, setData] = useState(Storage);
  let [index, setIndex] = useState(0);
  let [user, setUser] = useState(null);

  return (
    <MyContext.Provider value={[data, setData, index, setIndex, user, setUser]}>
      <Router />
    </MyContext.Provider>
  );
};

export default Context;
