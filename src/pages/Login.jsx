import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/api";

export default function Login({ setToken }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", { email, password });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      setToken(res.data.token);

      if (res.data.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/home");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-yellow-100">
      <form
        className="w-96 bg-amber-50 p-8 rounded-lg shadow-lg border border-slate-200"
        onSubmit={submit}
      >
        <h2 className="text-2xl font-semibold text-center text-slate-700 mb-6">
          Library Login
        </h2>

        <input
          type="email"
          placeholder="Email address"
          className="w-full mb-4 px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-100"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-5 px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-100"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          className="w-full bg-amber-600 text-white py-2 rounded-md hover:bg-amber-400transition"
        >
          Login
        </button>

        <p className="text-sm text-center mt-4 text-slate-600">
          No account?{" "}
          <Link to="/signup" className="text-amber-700 hover:underline">
            Signup
          </Link>
        </p>
      </form>
    </div>
  );
}
