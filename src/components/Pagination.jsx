export default function Pagination() {
  return (
    <div className="flex justify-center items-center gap-4 mt-10">
      <button className="border px-3 py-1 rounded hover:bg-gray-100">Prev</button>
      <span>Page 1 of 10</span>
      <button className="border px-3 py-1 rounded hover:bg-gray-100">Next</button>
    </div>
  );
}
