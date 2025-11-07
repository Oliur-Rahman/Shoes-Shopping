import { FaCartShopping } from "react-icons/fa6";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function Navbar() {
  const { items } = useSelector((state) => state.cart);
  console.log("items", items);
  return (
    <nav className="bg-slate-900 shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-2 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-white">
          <img src="/src/assets/Group 39.png" alt="logo" 
          className="w-32 h-16 "
          />
        </Link>

        <div className="flex items-center gap-6">
          <Link to="/" className="text-white ">
            Products
          </Link>
          <Link to="/checkout" className="text-white ">
            Track Order
          </Link>
          <Link to="/contact" className="text-white">
            Contact
          </Link>
          <Link to="/about" className="text-white">
            About Us
          </Link>

        </div>
      </div>
    </nav>
  );
}
