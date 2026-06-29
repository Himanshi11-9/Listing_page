import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const ProductPage = () => {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await api.get(`/products/${id}`);

        setProduct(response.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return <h1 className="text-center text-3xl mt-20">Loading...</h1>;
  }

  return (
    <div className="max-w-6xl mx-auto p-8">
      <div className="grid md:grid-cols-2 gap-10">
        {/* Left Side */}

        <div>
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full rounded-xl shadow-lg"
          />
        </div>

        {/* Right Side */}

        <div>
          <h1 className="text-4xl font-bold">{product.title}</h1>

          <p className="text-gray-500 mt-3 capitalize">{product.category}</p>

          <p className="text-green-600 text-3xl font-bold mt-5">
            ${product.price}
          </p>

          <p className="mt-4">⭐ {product.rating}</p>

          <p className="mt-4">
            <span className="font-bold">Brand :</span> {product.brand}
          </p>

          <p className="mt-4">
            <span className="font-bold">Stock :</span> {product.stock}
          </p>

          <p className="mt-6 text-gray-700 leading-7">{product.description}</p>

          <button
            onClick={() => addToCart(product)}
            className="mt-8 bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-700"
          >
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
