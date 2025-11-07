import { useDispatch, useSelector } from "react-redux";
import { setSort } from "../features/filterSlice"; 

export default function SortDropdown() {
  const dispatch = useDispatch();

  const currentSort = useSelector((state) => state.filter.sort); 

  const handleSortChange = (e) => {

    dispatch(setSort(e.target.value));
  };

  return (
    <div className="flex ml-auto mb-6">
      <select 
        className="border rounded-md px-3 py-2"
        onChange={handleSortChange}
        value={currentSort}       
      >
        <option value="Featured">Sort by: Featured</option>
        <option value="A to Z">Letter: A to Z</option>
        <option value="Z to A">Letter: Z to A</option>
        <option value="Price: Low to High">Price: Low to High</option>
        <option value="Price: High to Low">Price: High to Low</option>
        <option value="Oldest">Oldest</option>
        <option value="Newest">Newest</option>
      </select>
    </div>
  );
}