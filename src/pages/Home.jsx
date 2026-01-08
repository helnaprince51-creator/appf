import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/api";

export default function Home() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rentingId, setRentingId] = useState(null);

  const loadBooks = async () => {
    try {
      const res = await API.get("/books");
      const booksData = Array.isArray(res.data) ? res.data : [];

      const shuffledBooks = booksData.sort(() => Math.random() - 0.5);
      const firstRow = shuffledBooks.slice(0, 5);
      const remainingBooks = shuffledBooks.slice(5);

      setBooks([...remainingBooks, ...firstRow]);
    } catch (err) {
      console.error("Failed to load books", err);
      setBooks([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBooks();
  }, []);

  const rentBook = async (id) => {
    try {
      setRentingId(id);
      await API.post(`/rentals/rent/${id}`);
      alert("Book rented successfully!");
      loadBooks();
    } catch (err) {
      alert(err.response?.data?.message || "Rent failed");
    } finally {
      setRentingId(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
        <p className="text-emerald-800 text-xl font-semibold animate-pulse">
          Loading books...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4 bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-5 gap-4 px-2">
          {books.map((book) => (
            <div
              key={book._id}
              className="h-[420px] bg-white shadow-2xl rounded-3xl
                         border-2 border-emerald-200
                         hover:border-teal-400 transition-all
                         duration-300 flex flex-col overflow-hidden"
            >
              {/* IMAGE */}
              <div className="h-[55%] relative overflow-hidden">
                <Link to={`/books/${book._id}`}>
                  <img
                    src={
                      book.image ||
                      "https://images.unsplash.com/photo-1544947950-fa07a98d237f"
                    }
                    alt={book.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform"
                  />
                </Link>

                {!book.available && (
                  <div className="absolute inset-0 bg-red-500/90 flex items-center justify-center">
                    <span className="text-white font-bold text-lg">
                      RENTED
                    </span>
                  </div>
                )}
              </div>

              {/* CONTENT */}
              <div className="p-4 flex flex-col justify-between h-[45%]">
                <div>
                  <h3 className="font-bold text-lg text-emerald-900 line-clamp-2 mb-1">
                    {book.title}
                  </h3>
                  <p className="text-emerald-700 font-semibold truncate">
                    {book.author}
                  </p>
                </div>

                {/* ACTION BUTTONS */}
                <div className="mt-4 flex flex-col">
                  {/* DETAILS BUTTON (REPLACED PLAIN BOX) */}
                  <Link
                    to={`/books/${book._id}`}
                    className="h-12 mb-3 bg-gradient-to-r
                               from-teal-500 to-emerald-500
                               text-white font-bold rounded-xl
                               flex items-center justify-center
                               shadow hover:from-teal-600
                               hover:to-emerald-600 transition"
                  >
                    DETAILS
                  </Link>

                  {/* RENT BUTTON */}
                  {book.available && (
                    <button
                      onClick={() => rentBook(book._id)}
                      disabled={rentingId === book._id}
                      className="h-12 bg-emerald-600 text-white
                                 font-bold rounded-xl
                                 hover:bg-emerald-700 transition
                                 disabled:opacity-50"
                    >
                      {rentingId === book._id ? "Renting..." : "RENT"}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
