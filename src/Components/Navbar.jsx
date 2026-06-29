import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Navbar = () => {
  const { cart } = useContext(CartContext);
  return (
    <nav className="bg-indigo-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <Link to="/" className="text-2xl font-bold tracking-wide">
          H3R
        </Link>

        <Link
          to="/cart"
          className="bg-white text-indigo-600 px-4 py-2 rounded-lg font-semibold"
        >
          Cart ({cart.length})
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
