import { FaCartShopping } from "react-icons/fa6";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cartSlice";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
 
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition p-4 flex flex-col">
      <img
        src={product.image}
        alt={product.name}
        className="h-48 object-cover rounded-lg w-full"
      />
      <Link to={`/products/${product.id}`} className="text-lg font-semibold mt-3 hover:underline hover:text-amber-400">{product.name}</Link>
      <p className="text-gray-500">{product.category}</p>
      <div className="flex items-center justify-between mt-3">
        <span className="font-bold text-blue-600">${product.price}</span>
        <div className="flex gap-2">
          <button 
            onClick={() => dispatch(addToCart(product))}
            className="bg-amber-500 hover:bg-amber-600 cursor-pointer text-white px-4 py-1 "
          >
            <FaCartShopping />
          </button>
          {console.log("add to cart", addToCart(product))}
        </div>
      </div>
    </div>
  );
}
