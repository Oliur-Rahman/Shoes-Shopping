export default function SidebarFilters({ filters, setFilters, resetFilters }) {
  const handleCheckbox = (type, value) => {
    setFilters((prev) => {
      const arr = prev[type].includes(value)
        ? prev[type].filter((v) => v !== value)
        : [...prev[type], value];
      return { ...prev, [type]: arr };
    });
  };

  const handlePrice = (e) => {
    setFilters((prev) => ({ ...prev, price: Number(e.target.value) }));
  };

  const handleColor = (value) => {
    setFilters((prev) => {
      const arr = prev.color.includes(value)
        ? prev.color.filter((c) => c !== value)
        : [...prev.color, value];
      return { ...prev, color: arr };
    });
  };

  const brands = ["Nike", "Adidas", "Puma"];
  const categories = ["Running Shoes", "Sneakers"];
  const colors = ["red", "blue", "green", "black", "white", "yellow"];

  return (
    <aside className="w-full md:w-1/5 bg-white p-2 md:p-4 border tracking-tight leading-tight rounded-lg h-fit">
      <h3 className="font-bold mb-2">Filters</h3>

      {/* Category */}
      <div className=" mb-2 flex flex-row md:flex-col gap-2 md:items-start items-center">
        <h4 className="font-semibold mb-2">Category</h4>
        {categories.map((cat) => (
          <label key={cat} className="block text-sm text-gray-700">
            <input
              type="checkbox"
              checked={filters.category.includes(cat)}
              onChange={() => handleCheckbox("category", cat)}
              className="mr-2"
            />
            {cat}
          </label>
        ))}
      </div>

      {/* Brand */}
            <div className=" mb-2 flex flex-row md:flex-col gap-2 md:items-start items-center">
        <h4 className="font-semibold mb-2">Brand</h4>
        {brands.map((b) => (
          <label key={b} className="block text-sm text-gray-700">
            <input
              type="checkbox"
              checked={filters.brand.includes(b)}
              onChange={() => handleCheckbox("brand", b)}
              className="mr-2"
            />
            {b}
          </label>
        ))}
      </div>

      {/* Price */}
     <div className=" mb-2 flex flex-row md:flex-col gap-2 md:items-start items-center">
        <h4 className="font-semibold mb-2">Price Range</h4>
        <input
          type="range"
          min="50"
          max="500"
          step="10"
          value={filters.price}
          onChange={handlePrice}
          className="w-full"
        />
        <p className="text-sm text-gray-500">Up to ${filters.price}</p>
      </div>

      {/* Color */}
      <div className="mb-2">
        <h4 className="font-semibold mb-2">Color</h4>
        <div className="flex flex-wrap gap-2">
          {colors.map((c) => (
            <div
              key={c}
              onClick={() => handleColor(c)}
              className={`w-6 h-6 rounded-full border cursor-pointer bg-${c}-500 ${
                filters.color.includes(c)
                  ? "ring-2 ring-offset-2 ring-gray-700"
                  : ""
              }`}
            ></div>
          ))}
        </div>
      </div>

      {/* 🔁 Reset Button */}
      <button
        onClick={resetFilters}
        className="mt-2 w-full bg-gray-200 text-gray-800 font-medium py-2 rounded hover:bg-gray-300"
      >
        Reset Filters
      </button>
    </aside>
  );
}
