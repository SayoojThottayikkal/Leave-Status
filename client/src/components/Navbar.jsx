import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../redux/authSlice";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <header className="bg-white/10 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b  border-gray-700">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
        <Link
          to="/"
          className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent tracking-wide"
        >
          LeavePortal
        </Link>

        <nav className="hidden md:flex items-center space-x-6">
          <Link
            to="/"
            className="text-black hover:text-blue-400 font-medium transition"
          >
            Dashboard
          </Link>
          <Link
            to="/leaves"
            className="text-black hover:text-blue-400 font-medium transition"
          >
            My Leaves
          </Link>
          <Link
            to="/team"
            className="text-black hover:text-blue-400 font-medium transition"
          >
            Team
          </Link>

          {isAuthenticated ? (
            <div className="relative">
              <div
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center space-x-2 cursor-pointer select-none"
              >
                <img
                  src={user?.photo}
                  alt="User Avatar"
                  className="w-9 h-9 rounded-full border-2 border-blue-400"
                />
                <span className="text-black font-medium">
                  {user?.name || "User"}
                </span>
              </div>

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-gray-900 text-white rounded-lg shadow-lg py-2 border border-gray-700">
                  <button
                    onClick={() => {
                      navigate("/profile");
                      setDropdownOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-800 transition"
                  >
                    Profile
                  </button>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 hover:bg-red-600 transition"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-semibold px-4 py-2 rounded-md shadow hover:opacity-90 transition"
            >
              Login
            </Link>
          )}
        </nav>

        <button
          className="md:hidden text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-gray-900 text-white px-6 pb-4 space-y-3 border-t border-gray-700">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="block hover:text-blue-400 transition"
          >
            Dashboard
          </Link>
          <Link
            to="/leaves"
            onClick={() => setMenuOpen(false)}
            className="block hover:text-blue-400 transition"
          >
            My Leaves
          </Link>
          <Link
            to="/team"
            onClick={() => setMenuOpen(false)}
            className="block hover:text-blue-400 transition"
          >
            Team
          </Link>

          {isAuthenticated ? (
            <>
              <button
                onClick={() => {
                  navigate("/profile");
                  setMenuOpen(false);
                }}
                className="block w-full text-left hover:text-blue-400 transition"
              >
                Profile
              </button>
              <button
                onClick={handleLogout}
                className="block w-full text-left hover:text-red-500 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md block text-center mt-2"
            >
              Login
            </Link>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
