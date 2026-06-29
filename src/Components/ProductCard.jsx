import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden">

      <img
        src={product.thumbnail}
        alt={product.title}
        className="w-full h-52 object-cover"
      />

      <div className="p-4">

        <h2 className="font-bold text-lg truncate">
          {product.title}
        </h2>

        <p className="text-gray-500 capitalize mt-1">
          {product.category}
        </p>

        <p className="text-yellow-500 mt-2">
          ⭐ {product.rating}
        </p>

        <p className="text-green-600 text-xl font-bold mt-2">
          ${product.price}
        </p>

        <Link to={`/product/${product.id}`}>
          <button className="w-full mt-4 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700">
            View Details
          </button>
        </Link>

      </div>
    </div>
  );
};

export default ProductCard;