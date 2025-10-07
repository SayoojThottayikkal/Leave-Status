import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { login } from "../redux/authSlice";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await dispatch(login(form));
    if (res.meta.requestStatus === "fulfilled") {
      toast.success("Welcome back");
      navigate("/");
    } else {
      toast.error(res.payload || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black relative overflow-hidden">
      <div className="absolute -top-24 -left-16 w-80 h-80 bg-blue-600/20 blur-[100px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 blur-[120px] rounded-full"></div>

      <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-10 rounded-2xl shadow-2xl w-full max-w-md space-y-8 text-white relative z-10">
        <div className="text-center">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
            Welcome
          </h2>
          <p className="text-gray-300 mt-2 text-sm">
            Sign in to continue to{" "}
            <span className="font-semibold">LeavePortal</span>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="peer w-full px-4 pt-5 pb-2 rounded-lg bg-white/5 border border-gray-600 text-white placeholder-transparent focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
              placeholder="Email"
            />
            <label className="absolute left-4 top-2.5 text-gray-400 text-sm transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-gray-500 peer-placeholder-shown:text-base peer-focus:top-2.5 peer-focus:text-sm peer-focus:text-blue-300">
              Email
            </label>
          </div>

          <div className="relative">
            <input
              type="password"
              required
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="peer w-full px-4 pt-5 pb-2 rounded-lg bg-white/5 border border-gray-600 text-white placeholder-transparent focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
              placeholder="Password"
            />
            <label className="absolute left-4 top-2.5 text-gray-400 text-sm transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-gray-500 peer-placeholder-shown:text-base peer-focus:top-2.5 peer-focus:text-sm peer-focus:text-blue-300">
              Password
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 font-semibold text-white rounded-lg bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 hover:opacity-90 shadow-md transition-all duration-300 hover:shadow-lg"
          >
            {loading ? "Signing in..." : "Login"}
          </button>

          <div className="flex justify-between text-sm text-gray-400">
            <Link
              to="/forgot-password"
              className="hover:text-blue-400 transition"
            >
              Forgot Password?
            </Link>
            <Link to="/register" className="hover:text-blue-400 transition">
              Create Account
            </Link>
          </div>
        </form>

        {error && (
          <p className="text-red-400 text-center text-sm font-medium mt-3">
            {error}
          </p>
        )}
      </div>
    </div>
  );
};

export default Login;
