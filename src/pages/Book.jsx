import { useEffect, useState } from "react";
import API from "../api/api";
import { Link } from "react-router-dom";

export default function Books() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    API.get("/books").then(res => setBooks(res.data));
  }, []);

  const like = async (id) => {
    await API.post(`/books/like/${id}`);
    setBooks(prev => prev.map(b => b._id === id ? { ...b, likes: (b.likes || 0) + 1 } : b));
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h2 className="text-4xl font-bold mb-8 text-center">All Books</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {books.map(b => (
          <div key={b._id} className="bg-white shadow-lg rounded-lg overflow-hidden flex flex-col hover:scale-105 transition-transform duration-300">
            <Link to={`/books/${b._id}`}>
              <img
                src={b.image}
                alt={b.title}
                className="h-60 w-full object-cover"
              />
            </Link>
            <div className="p-4 flex flex-col flex-1">
              <h3 className="font-semibold text-lg mb-1">{b.title}</h3>
              <p className="text-gray-600 mb-2">{b.author}</p>
              <div className="mt-auto flex justify-between items-center">
                <button
                  onClick={() => like(b._id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  ❤️ {b.likes || 0}
                </button>
                <span className={`font-semibold ${b.available ? "text-green-600" : "text-red-600"}`}>
                  {b.available ? "Available" : "Rented"}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
