import React, { useContext, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { userDataContext } from "../context/UserContext";
import { authDataContext } from "../context/AuthContext";

const Navbar = () => {
  const { getCurrentUser, userData } = useContext(userDataContext);
  const { serverUrl } = useContext(authDataContext);

  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await axios.get(`${serverUrl}/api/auth/logout`, {
        withCredentials: true,
      });

      await getCurrentUser();
      navigate("/login");
    } catch (error) {
      console.log(error);
    }
  };

  const navItem =
    "px-4 py-2 rounded-lg hover:bg-gray-700 transition-all duration-300 cursor-pointer text-sm md:text-base font-medium";

  return (
    <nav className="bg-gray-900 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        
        {/* Top Section */}
        <div className="flex justify-between items-center">
          <h1
            className="text-2xl font-bold text-blue-400 cursor-pointer"
            onClick={() => navigate("/")}
          >
            Task Manager
          </h1>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-3xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          {/* Desktop Menu */}
          {!userData ? (
            <ul className="hidden md:flex items-center gap-3">
              <li className={navItem} onClick={() => navigate("/")}>
                Home
              </li>

              <li className={navItem} onClick={() => navigate("/about")}>
                About
              </li>

              

              <li className={navItem} onClick={() => navigate("/login")}>
                Login
              </li>

              <li
                className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition cursor-pointer"
                onClick={() => navigate("/register")}
              >
                Register
              </li>
            </ul>
          ) : (
            <ul className="hidden md:flex items-center gap-3">
              <li className={navItem} onClick={() => navigate("/dashboard")}>
                Dashboard
              </li>

              <li className={navItem} onClick={() => navigate("/tasks")}>
                My Tasks
              </li>

              <li className={navItem} onClick={() => navigate("/add-task")}>
                Add Task
              </li>

            

              

              

              <li className={navItem} onClick={() => navigate("/profile")}>
                Profile
              </li>

              {/* User Avatar */}
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center font-bold">
                  {userData?.name?.charAt(0)?.toUpperCase() || "U"}
                </div>

                <span className="text-sm">
                  {userData?.name}
                </span>
              </div>

              <button
                onClick={handleLogout}
                className="bg-red-600 px-4 py-2 rounded-lg hover:bg-red-700 transition"
              >
                Logout
              </button>
            </ul>
          )}
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden mt-4 bg-gray-800 rounded-xl p-4">
            {!userData ? (
              <ul className="flex flex-col gap-3">
                <li className={navItem} onClick={() => navigate("/")}>
                  Home
                </li>

                <li className={navItem} onClick={() => navigate("/about")}>
                  About
                </li>

                <li className={navItem} onClick={() => navigate("/features")}>
                  Features
                </li>

                <li className={navItem} onClick={() => navigate("/login")}>
                  Login
                </li>

                <li
                  className="bg-blue-600 px-4 py-2 rounded-lg text-center hover:bg-blue-700 cursor-pointer"
                  onClick={() => navigate("/register")}
                >
                  Register
                </li>
              </ul>
            ) : (
              <ul className="flex flex-col gap-3">
                <li
                  className={navItem}
                  onClick={() => navigate("/dashboard")}
                >
                  Dashboard
                </li>

                <li className={navItem} onClick={() => navigate("/tasks")}>
                  My Tasks
                </li>

                <li className={navItem} onClick={() => navigate("/add-task")}>
                  Add Task
                </li>

                <li
                  className={navItem}
                  onClick={() => navigate("/analytics")}
                >
                  Reports
                </li>

                <li
                  className={navItem}
                  onClick={() => navigate("/notifications")}
                >
                  Notifications
                </li>

                <li className={navItem} onClick={() => navigate("/profile")}>
                  Profile
                </li>

                <div className="flex items-center gap-2 py-2">
                  <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center font-bold">
                    {userData?.name?.charAt(0)?.toUpperCase() || "U"}
                  </div>

                  <span>{userData?.name}</span>
                </div>

                <button
                  onClick={handleLogout}
                  className="bg-red-600 px-4 py-2 rounded-lg hover:bg-red-700 transition"
                >
                  Logout
                </button>
              </ul>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;