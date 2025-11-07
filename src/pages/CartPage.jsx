import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  clearCart,
  decrement,
  increment,
  removeFromCart,
  setQuantity
} from "../features/cartSlice";

export default function CartPage() {
  const dispatch = useDispatch();
  const { items = [], total = 0 } = useSelector((state) => state.cart || {});
  //console.log("items",items);
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <main className="flex-grow max-w-7xl  px-4 py-10">
        <h2 className="text-3xl font-bold mb-6">Your Cart 🛒</h2>

        {items.length === 0 ? (
          <p className="text-gray-600">Your cart is empty.</p>
        ) : (
          <div className="space-y-1">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center bg-white shadow p-4 rounded-md"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div>
                    <h3 className="font-semibold text-lg">{item.name}</h3>
                    <p className="text-gray-500">${item.price}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => dispatch(decrement(item.id))}
                    className="px-2 py-1 bg-gray-200 rounded"
                  >
                    -
                  </button>
                  {/* <span>{item.quantity}</span> */}

                  <input
                    type="number"
                    value={item.quantity}
                    onChange={(e) => {
                      const newQuantity = Number(e.target.value);
                      // Only dispatch if the new value is a valid number >= 1
                      if (newQuantity >= 1) {
                        // We will define 'setQuantity' in cartSlice.js next
                        dispatch(
                          setQuantity({ id: item.id, quantity: newQuantity })
                        );
                      }
                      // Optional: Add logic to handle quantity <= 0 (e.g., remove from cart)
                    }}
                    className="w-24 px-2 py-1 border border-gray-300 focus:outline-none  rounded text-center"
                  />

                  <button
                    onClick={() => dispatch(increment(item.id))}
                    className="px-2 py-1 bg-gray-200 rounded"
                  >
                    +
                  </button>
                </div>

                <p className="font-bold">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>

                <button
                  onClick={() => dispatch(removeFromCart(item.id))}
                  className="text-red-500 hover:underline"
                >
                  Remove
                </button>
              </div>
            ))}

            <div className="flex justify-between items-center mt-6">
              <button
                onClick={() => dispatch(clearCart())}
                className="text-red-600 font-semibold hover:underline"
              >
                Clear Cart
              </button>
              <h3 className="text-xl font-bold">
                Total:{" "}
                <span className="text-blue-600">${total.toFixed(2)}</span>
              </h3>
            </div>

            <Link
              to="/checkout"
              className="block text-center bg-blue-600 text-white py-3 rounded-lg font-semibold mt-6 hover:bg-blue-700"
            >
              Proceed to Checkout
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
