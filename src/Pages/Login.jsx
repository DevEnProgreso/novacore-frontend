import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { setUser } from "../Store/userAuthSlice";

function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await axios.post(
        "https://localhost:7076/api/Auth/login",
        formData,
      );

      const { token, email, name } = res.data.result;
      const decoded = jwtDecode(token);
      console.log("Decoded JWT:", decoded);

      dispatch(
        setUser({
          id: decoded.id,
          email: email,
          name: name,
          role: decoded.role,
          token: token,
        }),
      );

      localStorage.setItem("token", token);
      navigate("/");
    } catch (err) {
      const msg =
        err.response?.data?.errorMessage?.[0] || "Credenciales incorrectas";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-gray-950 border border-cyan-500 rounded-lg p-8 shadow-[0_0_20px_rgba(34,211,238,0.3)]">
        <h2 className="text-3xl font-bold text-cyan-400 text-center mb-8 tracking-widest drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]">
          LOGIN
        </h2>

        {error && (
          <div className="bg-red-500/10 border border-red-500 text-red-400 px-4 py-3 rounded mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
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
            {loading ? "LOGGING IN..." : "LOGIN"}
          </button>
        </form>

        <p className="text-gray-500 text-center mt-6 text-sm">
          Do you not have an account?{" "}
          <Link to="/register" className="text-cyan-400 hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
