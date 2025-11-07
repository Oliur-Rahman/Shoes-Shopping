import ProductCard from "./ProductCard";

export default function ProductGrid({ products }) {
  if (products.length === 0) {
    return <p className="text-gray-600 text-center mt-10 w-full min-h-screen">No products found</p>;
  }

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">
        Showing {products.length} Products
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3  lg:grid-cols-4 xl:grid-cols-4 gap-6">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
