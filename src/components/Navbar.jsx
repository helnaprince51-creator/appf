
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  if (location.pathname === "/" || location.pathname === "/signup") {
    return null;
  }

  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <nav className="flex justify-between items-center p-4 bg-indigo-600 text-white shadow-md">
      {/* Logo */}
      <h1 className="font-bold text-xl flex items-center space-x-2">
        <span className="text-yellow-300 text-2xl">📚</span>
        <span>Library</span>
      </h1>

      {/* Links */}
      <div className="flex items-center">
        {role === "admin" ? (
          <>
            <Link
              to="/admin"
              className="hover:text-yellow-300 font-medium"
            >
              Admin Dashboard
            </Link>

            <button
              onClick={logout}
              className="ml-8 bg-yellow-400 text-indigo-800 px-4 py-1 rounded-md font-semibold hover:bg-yellow-300"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <div className="flex items-center space-x-6">
              <Link to="/home" className="hover:text-yellow-300 font-medium">
                Home
              </Link>
              <Link to="/rentals" className="hover:text-yellow-300 font-medium">
                Rentals
              </Link>
              <Link to="/profile" className="hover:text-yellow-300 font-medium">
                Profile
              </Link>
            </div>

            <button
              onClick={logout}
              className="ml-8 bg-yellow-400 text-indigo-800 px-4 py-1 rounded-md font-semibold hover:bg-yellow-300"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
