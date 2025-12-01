import axios from "axios";
import { useContext, useEffect } from "react";
import { MyProduct } from "../context/ProductCreate";
import { Link } from "react-router";

const Home = () => {
  let { allProducts, setAllProducts, setCart } = useContext(MyProduct);

  let fetchProduct = async () => {
    try {
      let res = await axios.get("https://fakestoreapi.com/products");
      // console.log(res.data);

      setAllProducts(res.data);
    } catch (error) {
      console.log("error in api call", error);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, []);

return (
  <div className="flex flex-wrap gap-6 justify-center p-6">
    {allProducts.map((product) => (
      <Link
        key={product.id}
        to={`/product/${product.id}`}
        className="w-64 bg-white border rounded-xl shadow-md p-4 flex flex-col hover:shadow-lg transition-all"
      >
        <div className="h-40 flex items-center justify-center mb-3">
          <img
            src={product.image}
            alt={product.title}
            className="h-full object-contain"
          />
        </div>

        <h3 className="font-semibold text-sm line-clamp-2 mb-2">
          {product.title}
        </h3>

        <p className="text-gray-700 font-bold mb-2">${product.price}</p>
     
        {/* Keep Add to Cart — stop propagation so clicking "Add to Cart" doesn't follow Link */}
        <button
          onClick={(e) => {
            e.preventDefault();   // prevent Link navigation when clicking button
            e.stopPropagation();
            setCart((prevCart) => [
              ...prevCart,
              {
                id: product.id,
                title: product.title,
                price: product.price,
                image: product.image,
              },
            ]);
          }}
          className="bg-blue-500 text-white px-3 py-2 rounded hover:bg-blue-600 mt-auto"
        >
          Add to Cart
        </button>
      </Link>
    ))}
  </div>
);

};
export default Home;
