import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const CartPage = () => {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
  } = useContext(CartContext);

  if (cart.length === 0) {
    return (
      <h1 className="text-3xl text-center mt-20">
        Your Cart is Empty 🛒
      </h1>
    );
  }

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const tax = subtotal * 0.1;
  const shipping = subtotal > 0 ? 50 : 0;
  const total = subtotal + tax + shipping;

  return (
    <div className="max-w-7xl mx-auto p-6 grid lg:grid-cols-3 gap-8">

      {/* Left Section */}

      <div className="lg:col-span-2">

        <h1 className="text-4xl font-bold mb-8">
          Shopping Cart
        </h1>

        <div className="space-y-6">

          {cart.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center bg-white p-5 rounded-xl shadow"
            >
              <div className="flex gap-6">

                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-28 h-28 object-contain"
                />

                <div>

                  <h2 className="text-xl font-bold">
                    {item.title}
                  </h2>

                  <p className="text-lg text-green-600 font-semibold mt-2">
                    ${item.price}
                  </p>

                  <p className="mt-2">
                    Quantity : {item.quantity}
                  </p>

                  <div className="flex gap-3 mt-4">

                    <button
                      onClick={() => decreaseQuantity(item.id)}
                      className="bg-gray-300 px-4 py-1 rounded hover:bg-gray-400"
                    >
                      -
                    </button>

                    <button
                      onClick={() => increaseQuantity(item.id)}
                      className="bg-gray-300 px-4 py-1 rounded hover:bg-gray-400"
                    >
                      +
                    </button>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
                    >
                      Remove
                    </button>

                  </div>

                </div>

              </div>

              <div className="text-right">

                <p className="font-semibold">
                  Total
                </p>

                <p className="text-xl font-bold text-indigo-600">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>

              </div>

            </div>
          ))}

        </div>

      </div>

      {/* Right Section */}

      <div className="bg-white p-6 rounded-xl shadow h-fit sticky top-24">

        <h2 className="text-2xl font-bold mb-6">
          Bill Summary
        </h2>

        <div className="flex justify-between mb-3">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between mb-3">
          <span>Tax (10%)</span>
          <span>${tax.toFixed(2)}</span>
        </div>

        <div className="flex justify-between mb-3">
          <span>Shipping</span>
          <span>${shipping.toFixed(2)}</span>
        </div>

        <hr className="my-5" />

        <div className="flex justify-between text-2xl font-bold">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>

        <button className="w-full mt-6 bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition">
          Checkout
        </button>

      </div>

    </div>
  );
};

export default CartPage;