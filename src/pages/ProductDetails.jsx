import { Link, useNavigate, useParams } from "react-router-dom";
import { allProducts } from "../data/allProducts";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cartSlice";

export default function ProductDetails() {
  const { id } = useParams();
  const product = allProducts.find((p) => p.id === parseInt(id));
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleBuyNow = () => {
    dispatch(addToCart(product));
    navigate("/checkout");
  };

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <div className="flex-grow flex items-center justify-center text-gray-600 text-lg">
          Product not found with ID: {id}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <main className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <img
            src={product.image}
            alt={product.name}
            className="rounded-xl shadow-lg w-full h-auto object-cover"
          />
        </div>

        <div>
          <h1 className="text-3xl font-bold mb-3">{product.name}</h1>
          <p className="text-gray-500 mb-3">{product.category}</p>
          <p className="text-lg font-semibold text-blue-600 mb-4">
            ${product.price}
          </p>
          <p className="text-gray-700 mb-6">
            This is a premium-quality {product.category} from {product.brand}.
            Comfortable, durable, and perfect for daily use.
          </p>

          <div className="flex items-center gap-4">
            <button
              onClick={() =>
                //   alert(`Buying ${product.name} for $${product.price}`)
                handleBuyNow
              }
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 py-2 w-full  shadow"
            >
              Buy Now
            </button>
            <button
              onClick={() => dispatch(addToCart(product))}
              className="bg-amber-400 hover:bg-amber-500 text-black font-semibold px-6 py-2  shadow w-full"
            >
              Add to Cart
            </button>
          </div>

          <Link
            to="/products"
            className="mt-8 text-blue-600 hover:underline font-semibold"
          >
            ← Back to Products
          </Link>
        </div>
      </main>
    </div>
  );
}
