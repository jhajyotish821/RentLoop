
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Repeat2,
  Search,
  Menu,
  X,
  LayoutDashboard,
  Heart,
  LogOut,
  ChevronDown,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const navigate = useNavigate();

  const {
    user,
    loading,
    isAuthenticated,
    logout,
  } = useAuth();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Explore", path: "/explore" },
    { name: "Categories", path: "/categories" },
    { name: "About Us", path: "/about" },
    { name: "Contact Us", path: "/contact" },
  ];

  const dashboardPath =
    user?.role === "admin"
      ? "/admin/dashboard"
      : "/dashboard";

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setIsProfileOpen(false);
      setIsMenuOpen(false);
      navigate("/");
    }
  };

  const closeMobileMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-[#FAF9F6] border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-5 md:px-8 h-20 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5">
          <div className="bg-[#174C3C] p-2.5 rounded-xl">
            <Repeat2 size={23} color="white" />
          </div>

          <span className="text-2xl font-bold tracking-tight text-[#174C3C]">
            RentLoop
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="text-sm font-medium text-gray-600 hover:text-[#174C3C] transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden sm:flex items-center gap-5">

          <Link
            to="/explore"
            className="flex items-center gap-2 text-gray-600 hover:text-[#174C3C] transition"
          >
            <Search size={19} />
            <span className="text-sm font-medium">Search</span>
          </Link>

          {!loading && (
            <>
              {!isAuthenticated ? (
                <>
                  {/* Guest Actions */}
                  <Link
                    to="/login"
                    className="text-sm font-semibold text-gray-700 hover:text-[#174C3C]"
                  >
                    Login
                  </Link>

                  <Link
                    to="/signup"
                    className="text-sm font-semibold text-[#174C3C] hover:underline"
                  >
                    Sign Up
                  </Link>

                  <Link
                    to="/login"
                    className="bg-[#174C3C] text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#10382C] transition"
                  >
                    List an Item
                  </Link>
                </>
              ) : (
                <>
                  {/* User Actions */}
                  {user?.role === "user" && (
                    <Link
                      to="/list-item"
                      className="bg-[#174C3C] text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#10382C] transition"
                    >
                      List an Item
                    </Link>
                  )}

                  {/* Profile Dropdown */}
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() =>
                        setIsProfileOpen(!isProfileOpen)
                      }
                      className="flex items-center gap-2 text-gray-700 hover:text-[#174C3C]"
                    >
                      <div className="w-10 h-10 rounded-full bg-[#174C3C] text-white flex items-center justify-center font-bold">
                        {user?.name?.charAt(0)?.toUpperCase() || "U"}
                      </div>

                      <ChevronDown size={17} />
                    </button>

                    {isProfileOpen && (
                      <div className="absolute right-0 top-14 w-56 bg-white rounded-xl shadow-lg border border-gray-100 py-2">

                        <div className="px-4 py-3 border-b border-gray-100">
                          <p className="font-semibold text-sm text-[#242824]">
                            {user?.name || "User"}
                          </p>

                          <p className="text-xs text-gray-500 truncate">
                            {user?.email}
                          </p>
                        </div>

                        <Link
                          to={dashboardPath}
                          onClick={() => setIsProfileOpen(false)}
                          className="flex items-center gap-3 px-4 py-3 text-sm text-gray-600 hover:bg-[#FAF9F6]"
                        >
                          <LayoutDashboard size={17} />
                          Dashboard
                        </Link>

                        {user?.role === "user" && (
                          <Link
                            to="/wishlist"
                            onClick={() => setIsProfileOpen(false)}
                            className="flex items-center gap-3 px-4 py-3 text-sm text-gray-600 hover:bg-[#FAF9F6]"
                          >
                            <Heart size={17} />
                            My Wishlist
                          </Link>
                        )}

                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50"
                        >
                          <LogOut size={17} />
                          Logout
                        </button>
                      </div>
                    )}
                  </div>
                </>
              )}
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="sm:hidden p-2 text-[#174C3C]"
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="sm:hidden border-t border-gray-200 bg-[#FAF9F6] px-6 py-5">
          <div className="flex flex-col gap-5">

            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={closeMobileMenu}
                className="text-gray-700 font-medium hover:text-[#174C3C]"
              >
                {link.name}
              </Link>
            ))}

            <Link
              to="/explore"
              onClick={closeMobileMenu}
              className="flex items-center gap-2 text-gray-700 font-medium"
            >
              <Search size={18} />
              Search
            </Link>

            {!loading && (
              <>
                {!isAuthenticated ? (
                  <>
                    {/* Guest Mobile Actions */}
                    <Link
                      to="/login"
                      onClick={closeMobileMenu}
                      className="font-semibold text-gray-700"
                    >
                      Login
                    </Link>

                    <Link
                      to="/signup"
                      onClick={closeMobileMenu}
                      className="font-semibold text-[#174C3C]"
                    >
                      Sign Up
                    </Link>

                    <Link
                      to="/login"
                      onClick={closeMobileMenu}
                      className="bg-[#174C3C] text-white text-center py-3 rounded-lg font-semibold"
                    >
                      List an Item
                    </Link>
                  </>
                ) : (
                  <>
                    {/* Logged-in Mobile Actions */}
                    <div className="border-t border-gray-200 pt-4">
                      <p className="font-semibold text-[#242824]">
                        {user?.name || "User"}
                      </p>

                      <p className="text-xs text-gray-500 mt-1">
                        {user?.email}
                      </p>

                      <p className="text-xs text-[#174C3C] mt-1 font-medium capitalize">
                        {user?.role} Account
                      </p>
                    </div>

                    <Link
                      to={dashboardPath}
                      onClick={closeMobileMenu}
                      className="flex items-center gap-2 text-gray-700 font-medium"
                    >
                      <LayoutDashboard size={18} />
                      Dashboard
                    </Link>

                    {user?.role === "user" && (
                      <>
                        <Link
                          to="/wishlist"
                          onClick={closeMobileMenu}
                          className="flex items-center gap-2 text-gray-700 font-medium"
                        >
                          <Heart size={18} />
                          My Wishlist
                        </Link>

                        <Link
                          to="/list-item"
                          onClick={closeMobileMenu}
                          className="bg-[#174C3C] text-white text-center py-3 rounded-lg font-semibold"
                        >
                          List an Item
                        </Link>
                      </>
                    )}

                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2 text-red-600 font-semibold"
                    >
                      <LogOut size={18} />
                      Logout
                    </button>
                  </>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
