import { useEffect, useState } from "react";
import API from "../api/api";

export default function Rentals() {
  const [rentals, setRentals] = useState([]);

  const loadRentals = async () => {
    const res = await API.get("/rentals/my");
    setRentals(res.data);
  };

  useEffect(() => {
    loadRentals();
  }, []);

  const returnBook = async (id) => {
    await API.put(`/rentals/return/${id}`);
    loadRentals();
  };

  return (
    <div className="min-h-screen bg-yellow-50 p-6">
      <h2 className="text-3xl font-bold text-green-800 mb-6 text-center">
        My Rented Books
      </h2>

      {rentals.length === 0 && (
        <p className="text-center text-gray-500 mt-10 text-lg">
          You have no rented books.
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {rentals.map((r) => (
          <div
            key={r._id}
            className="bg-white rounded-2xl shadow-lg p-5 border border-gray-200 hover:shadow-2xl transition duration-300"
          >
            <h3 className="font-semibold text-xl text-green-700 mb-2">
              {r.book.title}
            </h3>
            <p className="text-gray-600 mb-1">
              <span className="font-medium">Author:</span> {r.book.author}
            </p>
            <p className="text-gray-600 mb-3">
              <span className="font-medium">Rented On:</span>{" "}
              {new Date(r.rentedAt).toLocaleDateString()}
            </p>

            <button
              onClick={() => returnBook(r._id)}
              className="mt-2 w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-semibold transition duration-300"
            >
              Return Book
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
