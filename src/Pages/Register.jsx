import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

function Register() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "Customer",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await axios.post("https://localhost:7076/api/Auth/register", formData);
      navigate("/login");
    } catch (err) {
      const msg =
        err.response?.data?.errorMessage?.[0] || "Error al registrarse";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-gray-950 border border-cyan-500 rounded-lg p-8 shadow-[0_0_20px_rgba(34,211,238,0.3)]">
        <h2 className="text-3xl font-bold text-cyan-400 text-center mb-8 tracking-widest drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]">
          REGISTER
        </h2>

        {error && (
          <div className="bg-red-500/10 border border-red-500 text-red-400 px-4 py-3 rounded mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="bg-black border border-gray-700 focus:border-cyan-500 text-white px-4 py-3 rounded outline-none transition focus:shadow-[0_0_10px_rgba(34,211,238,0.4)]"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="bg-black border border-gray-700 focus:border-cyan-500 text-white px-4 py-3 rounded outline-none transition focus:shadow-[0_0_10px_rgba(34,211,238,0.4)]"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            className="bg-black border border-gray-700 focus:border-cyan-500 text-white px-4 py-3 rounded outline-none transition focus:shadow-[0_0_10px_rgba(34,211,238,0.4)]"
          />

          <button
            type="submit"
            disabled={loading}
            className="border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-black px-4 py-3 rounded transition duration-200 tracking-widest font-bold mt-2 disabled:opacity-50 drop-shadow-[0_0_6px_rgba(34,211,238,0.6)]"
          >
            {loading ? "REGISTERING..." : "REGISTER"}
          </button>
        </form>

        <p className="text-gray-500 text-center mt-6 text-sm">
          Do you already have an account?{" "}
          <Link to="/login" className="text-cyan-400 hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
