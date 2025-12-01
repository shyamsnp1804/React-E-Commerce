// pages/ProductDetails.jsx
import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import axios from "axios";
import { MyProduct } from "../context/ProductCreate"; 

const ProductDetails = () => {
  const { id } = useParams();              // id is a string
  const productId = Number(id);           // convert if you compare numbers
  const { allProducts, setCart } = useContext(MyProduct);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // try to find product in context first
    const found = allProducts.find((p) => Number(p.id) === productId);
    if (found) {
      setProduct(found);
      setLoading(false);
      return;
    }

    // otherwise fetch single product
    const fetchSingle = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`https://fakestoreapi.com/products/${productId}`);
        setProduct(res.data);
      } catch (err) {
        console.error("Error fetching product:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSingle();
  }, [allProducts, productId]);

  if (loading) return <p className="p-6">Loading...</p>;
  if (!product) return <p className="p-6">Product not found</p>;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 px-3 py-1 border rounded"
      >
        ← Back
      </button>

      <div className="flex flex-col md:flex-row gap-6">
        <img src={product.image} alt={product.title} className="w-full md:w-1/3 object-contain" />
        <div>
          <h1 className="text-2xl font-bold mb-2">{product.title}</h1>
          <p className="text-gray-700 mb-4">{product.description}</p>
          <p className="text-xl font-semibold mb-4">${product.price}</p>

          <div className="flex gap-2">
            <button
              onClick={() =>
                setCart((prev) => [
                  ...prev,
                  {
                    id: product.id,
                    title: product.title,
                    price: product.price,
                    image: product.image,
                  },
                ])
              }
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Add to Cart
            </button>
            <button
              onClick={() => navigate("/cart")}
              className="px-4 py-2 border rounded"
            >
              Go to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
