import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/api";

export default function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(false);

  // Load book details
  const loadBook = async () => {
    try {
      const res = await API.get(`/books/${id}`);
      setBook(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load book details");
    }
  };

  useEffect(() => {
    loadBook();
  }, [id]);

  // Rent book
  const rentBook = async () => {
    try {
      setLoading(true);
      await API.post(`/rentals/rent/${id}`);
      await loadBook(); // Refresh book status
      alert("Book rented successfully 📚");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Rent failed");
    } finally {
      setLoading(false);
    }
  };

  if (!book) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6 max-w-xl mx-auto">
      <img
        src={book.image}
        alt={book.title}
        className="w-full h-60 object-cover mb-4 rounded"
      />

      <h2 className="text-2xl font-bold mb-1">{book.title}</h2>
      <p className="text-gray-600">Author: {book.author}</p>
      <p className="text-gray-600">Genre: {book.genre}</p>
      <p className="mt-2">
        Status:{" "}
        <span
          className={`font-semibold ${
            book.available ? "text-green-600" : "text-red-600"
          }`}
        >
          {book.available ? "Available" : "Rented"}
        </span>
      </p>

      <p className="mt-2">👍 Likes: {book.likes}</p>

      {/* RENT BUTTON */}
      {book.available ? (
        <button
          onClick={rentBook}
          disabled={loading}
          className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          {loading ? "Renting..." : "Rent Book"}
        </button>
      ) : (
        <p className="mt-4 text-sm text-gray-500">
          This book is currently rented
        </p>
      )}
    </div>
  );
}
