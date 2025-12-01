import React, { useContext } from "react";
import { MyProduct } from "../context/ProductCreate";

const Cart = () => {
  let { cart } = useContext(MyProduct);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
      {cart.length === 0 ? (
        <p className="font-bold text-xl">No Item Added In Cart</p>
      ) : (
        cart.map((product) => (
          <div
            key={product.id}
            className="border rounded-lg shadow-md p-4 flex flex-col"
          >
            <img
              src={product.image}
              alt={product.title}
              className="h-40 object-contain mb-3"
            />
            <h3 className="font-semibold text-sm line-clamp-2 mb-2">
              {product.title}
            </h3>
            <p className="text-gray-700 font-bold mb-2">${product.price}</p>
            <button className="bg-blue-500 text-white px-3 py-2 rounded hover:bg-blue-600 mt-auto">
              Check Out
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default Cart;
