import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

import { register } from "../redux/authSlice";

const Register = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "employee",
  });
  const [profileImage, setProfileImage] = useState(null);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    Object.keys(form).forEach((key) => formData.append(key, form[key]));
    if (profileImage) formData.append("profileImage", profileImage);

    const res = await dispatch(register(formData));

    if (res.meta.requestStatus === "fulfilled") {
      navigate("/login");
    } else {
      error(res.payload);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black px-4">
      <div className="bg-white/10 backdrop-blur-xl border border-white/20border border-gray-300 p-10 rounded-xl shadow-xl w-full max-w-md space-y-8">
        <h2 className="text-4xl font-extrabold text-center text-balck tracking-tight">
          Create an Account
        </h2>
        <p className="text-center text-gray-500 text-sm">
          Register your new account
        </p>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
          encType="multipart/form-data"
        >
          <input
            type="text"
            placeholder="Full Name"
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-400"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-400"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-400"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />

          <select
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-300 text-gray-600"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
          >
            <option value="employee">Employee</option>
            <option value="teamLead">Team Lead</option>
            <option value="projectLead">Project Lead</option>
            <option value="HR">HR</option>
            <option value="CEO">CEO</option>
          </select>

          <input
            type="file"
            accept="image/*"
            className="w-full text-sm text-gray-600 border border-gray-300 rounded-lg file:bg-indigo-100 file:text-red-700 file:px-3 file:py-2 file:rounded-md file:border-0 hover:file:bg-indigo-200"
            onChange={(e) => setProfileImage(e.target.files[0])}
          />

          <button
            type="submit"
            className="w-full py-3 bg-black text-white font-semibold rounded-lg hover:from-indigo-600 hover:to-purple-700 transition duration-300 shadow-md"
          >
            {loading ? "Registering..." : "Register"}
          </button>

          <div className="text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-red-800 hover:text-black font-medium transition"
            >
              Login
            </Link>
          </div>
        </form>

        {error && (
          <p className="text-red-600 text-center text-sm font-medium">
            {error}
          </p>
        )}
      </div>
    </div>
  );
};

export default Register;
