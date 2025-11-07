import { BiSearch } from "react-icons/bi";
import { FaCartShopping } from "react-icons/fa6";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function SearchBar({ searchTerm, setSearchTerm }) {
  const { items } = useSelector((state) => state.cart);
  return (
    <div className="flex items-center bg-gray-100 rounded-lg px-4 py-2 w-full md:w-1/2 mx-auto my-6">
      <input
        type="text"
        placeholder="Search for shoes..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="flex-grow bg-transparent outline-none px-6 py-2 border border-blue-300 "
      />
      <button
        className=" px-4 py-2 rounded-lg font-semibold "
        onClick={() => setSearchTerm("")}
      >
        <BiSearch className="text-3xl" />
      </button>
      <Link
        to="/cart"
        className="relative flex bg-amber-400 px-6 py-2 items-center gap-2"
      >
        <FaCartShopping />
        View Cart
        {items.length> 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
                {items.length}
              </span>
            )}
      </Link>
    </div>
  );
}
