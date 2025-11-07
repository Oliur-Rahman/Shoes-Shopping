import { useMemo, useState } from "react";
import Pagination from "../components/Pagination";
import ProductGrid from "../components/ProductGrid";
import SearchBar from "../components/SearchBar";
import SidebarFilters from "../components/SidebarFilters";
import SortDropdown from "../components/SortDropdown";
import { allProducts } from "../data/allProducts";
import { useSelector } from "react-redux";


const applySorting = (products, sortType) => {
  // Always work with a copy to avoid mutating the source array
  const sortedProducts = [...products]; 

  switch (sortType) {
    case 'Price: Low to High':
      // Assumes 'price' is a number or can be easily parsed (e.g., parseFloat(a.price))
      return sortedProducts.sort((a, b) => a.price - b.price);
    case 'Price: High to Low':
      return sortedProducts.sort((a, b) => b.price - a.price);
    case 'A to Z':
      return sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
    case 'Z to A':
      return sortedProducts.sort((a, b) => b.name.localeCompare(a.name));
    case 'Newest':
      // Requires a 'dateAdded' property on product objects for proper implementation
      return sortedProducts; 
    case 'Oldest':
    case 'Featured':
    default:
      return sortedProducts; // Return original order
  }
};




export default function ProductsPage() {
  const [filters, setFilters] = useState({
    brand: [],
    category: [],
    price: 500,
    color: [],
  });

  const [searchTerm, setSearchTerm] = useState("");
const sortType = useSelector((state) => state.filter.sort);
  const resetFilters = () => {
    setFilters({
      brand: [],
      category: [],
      price: 500,
      color: [],
    });
    setSearchTerm("");
  };
  const filteredProducts = useMemo(() => {
    return allProducts.filter((p) => {
      const matchesBrand =
        filters.brand.length === 0 || filters.brand.includes(p.brand);
      const matchesCategory =
        filters.category.length === 0 || filters.category.includes(p.category);
      const matchesPrice = p.price <= filters.price;
      const matchesColor =
        filters.color.length === 0 || filters.color.includes(p.color);
      const matchesSearch = p.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      return (
        matchesBrand &&
        matchesCategory &&
        matchesPrice &&
        matchesColor &&
        matchesSearch
      );
    });
  }, [filters, searchTerm]);

  const sortedProducts = useMemo(() => {
    return applySorting(filteredProducts, sortType);
  }, [filteredProducts, sortType]);

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col">
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      <main className="max-w-7xl   mx-auto flex flex-col md:flex-row gap-6 px-4">
        <SidebarFilters
          filters={filters}
          setFilters={setFilters}
          resetFilters={resetFilters}
        />
        <div className="flex-grow-1 flex flex-col">
          <SortDropdown />
          {/* <ProductGrid products={filteredProducts} /> */}
          <ProductGrid products={sortedProducts} />
          <Pagination />
        </div>
      </main>
    </div>
  );
}
