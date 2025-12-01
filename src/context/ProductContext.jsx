import { useState } from "react";
import { MyProduct } from "./ProductCreate";

export const MyProductProvider = ({ children }) => {
  const [allProducts, setAllProducts] = useState([]);
  const [cart, setCart] = useState([]);
  console.log("product in context", allProducts);
  console.log("product in cart", cart);

  return (
    <MyProduct.Provider value={{ allProducts, setAllProducts, cart, setCart }}>
      {children}
    </MyProduct.Provider>
  );
};
