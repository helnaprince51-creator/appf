import { Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import AdminDashboard from "./pages/AdminDashboard";
import BookDetails from "./pages/BookDetails";
import Rentals from "./pages/Rentals";

function App() {
  const [token, setToken] = useState(null);

  useEffect(() => {
    setToken(localStorage.getItem("token"));
  }, []);

  return (
    <>
      {token && <Navbar />}

      <Routes>
        {/* Auth */}
        <Route path="/" element={<Login setToken={setToken} />} />
        <Route path="/signup" element={<Signup />} />

        {/* User */}
        <Route path="/home" element={token ? <Home /> : <Navigate to="/" />} />
        <Route path="/profile" element={token ? <Profile /> : <Navigate to="/" />} />
        <Route path="/books/:id" element={token ? <BookDetails /> : <Navigate to="/" />} />
        <Route path="/rentals" element={token ? <Rentals /> : <Navigate to="/" />} />

        {/* Admin */}
        <Route path="/admin" element={token ? <AdminDashboard /> : <Navigate to="/" />} />
      </Routes>
    </>
  );
}

export default App;
