import { useState } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

export default function CheckoutPage() {
 // const location = useLocation();
  const navigate = useNavigate();
  //const product = location.state?.product;
   const { items=[], total = 0} = useSelector((state) => state.cart || {});
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    payment: "credit",
  });
    // console.log("product",product);
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `✅ Order placed for ${items?.name || "your items"}!\nThank you ${
        form.name
      }!`
    );
    navigate("/products");
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <main className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* LEFT: Product Summary */}
        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-2xl font-semibold mb-4">Order Summary</h2>

          {
            items?.map((item, index) => (
              <div key={index} className="flex gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-32 h-32 object-cover rounded-lg"
                />
                <div>
                  <h3 className="text-lg font-semibold">{item.name}</h3>
                  <p className="text-gray-500">{item.category}</p>
                  <p className="font-bold text-blue-600 mt-2">${item.price}</p>
                </div>
              </div>
            ))
        
  
          }
          <div className="text-right text-2xl">
            Total: {" "}
            <span className="font-bold text-blue-600">${total}</span>
          </div>
        </div>

        {/* RIGHT: Checkout Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow rounded-xl p-6 space-y-4"
        >
          <h2 className="text-2xl font-semibold mb-2">Checkout Details</h2>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring focus:ring-blue-200"
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring focus:ring-blue-200"
          />
          <textarea
            name="address"
            placeholder="Shipping Address"
            value={form.address}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg px-3 py-2 h-24 focus:ring focus:ring-blue-200"
          ></textarea>

          <div>
            <label className="font-semibold block mb-2">Payment Method</label>
            <select
              name="payment"
              value={form.payment}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring focus:ring-blue-200"
            >
              <option value="credit">Credit Card</option>
              <option value="debit">Debit Card</option>
              <option value="bkash">bKash</option>
              <option value="cod">Cash on Delivery</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg"
          >
            Confirm Order
          </button>

          <Link
            to="/products"
            className="block text-center text-blue-600 hover:underline font-semibold"
          >
            ← Back to Products
          </Link>
        </form>
      </main>
    </div>
  );
}
