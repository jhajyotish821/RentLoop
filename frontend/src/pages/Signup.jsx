
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Repeat2,
  UserRound,
  Mail,
  Lock,
  Phone,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

function Signup() {
  const navigate = useNavigate();
  const { signup } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    const { confirmPassword, ...signupData } = formData;

    try {
      setLoading(true);

      await signup(signupData);

      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Signup failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-5xl grid md:grid-cols-2 bg-white rounded-3xl overflow-hidden shadow-xl">

        {/* Left Section */}
        <div className="hidden md:flex flex-col justify-between bg-[#174C3C] text-white p-12">
          <Link to="/" className="flex items-center gap-2">
            <Repeat2 size={30} />
            <span className="text-2xl font-bold">RentLoop</span>
          </Link>

          <div>
            <p className="text-[#C6A66B] font-semibold mb-4">
              JOIN THE RENTAL REVOLUTION
            </p>

            <h1 className="text-4xl font-bold leading-tight mb-6">
              Own less.
              <br />
              Experience more.
            </h1>

            <p className="text-white/75 leading-relaxed">
              Create your free account and become part of a smarter
              community where you can rent what you need and earn
              from what you own.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3">
                <ShieldCheck className="text-[#C6A66B]" />
                <span className="text-sm text-white/85">
                  One account for renting and listing
                </span>
              </div>

              <div className="flex items-center gap-3">
                <ShieldCheck className="text-[#C6A66B]" />
                <span className="text-sm text-white/85">
                  Simple and secure experience
                </span>
              </div>
            </div>
          </div>

          <p className="text-sm text-white/60">
            © 2026 RentLoop. All rights reserved.
          </p>
        </div>

        {/* Right Section */}
        <div className="p-7 sm:p-12">
          <div className="md:hidden flex items-center gap-2 text-[#174C3C] mb-8">
            <Repeat2 size={28} />
            <span className="text-2xl font-bold">RentLoop</span>
          </div>

          <div className="mb-7">
            <h2 className="text-3xl font-bold text-[#242824]">
              Create Account
            </h2>

            <p className="text-gray-500 mt-2">
              Join RentLoop and start your journey.
            </p>
          </div>

          {/* Account Type */}
          <div className="mb-6 p-4 rounded-xl bg-[#174C3C]/5 border border-[#174C3C]/10">
            <div className="flex items-center gap-2 text-[#174C3C] font-semibold">
              <UserRound size={19} />
              Normal User Account
            </div>

            <p className="text-xs text-gray-500 mt-2 leading-relaxed">
              Your account lets you rent products and list your own
              products. No separate account is required.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Full Name */}
            <div>
              <label className="block text-sm font-semibold text-[#242824] mb-2">
                Full Name
              </label>

              <div className="flex items-center border border-gray-200 rounded-xl px-4 focus-within:border-[#174C3C]">
                <UserRound size={19} className="text-gray-400" />

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  autoComplete="name"
                  className="w-full p-3.5 outline-none bg-transparent text-sm"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-[#242824] mb-2">
                Email Address
              </label>

              <div className="flex items-center border border-gray-200 rounded-xl px-4 focus-within:border-[#174C3C]">
                <Mail size={19} className="text-gray-400" />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  autoComplete="email"
                  className="w-full p-3.5 outline-none bg-transparent text-sm"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-semibold text-[#242824] mb-2">
                Phone Number
              </label>

              <div className="flex items-center border border-gray-200 rounded-xl px-4 focus-within:border-[#174C3C]">
                <Phone size={19} className="text-gray-400" />

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  autoComplete="tel"
                  className="w-full p-3.5 outline-none bg-transparent text-sm"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-[#242824] mb-2">
                Password
              </label>

              <div className="flex items-center border border-gray-200 rounded-xl px-4 focus-within:border-[#174C3C]">
                <Lock size={19} className="text-gray-400" />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Minimum 8 characters"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  className="w-full p-3.5 outline-none bg-transparent text-sm"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-400 hover:text-[#174C3C]"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-semibold text-[#242824] mb-2">
                Confirm Password
              </label>

              <div className="flex items-center border border-gray-200 rounded-xl px-4 focus-within:border-[#174C3C]">
                <Lock size={19} className="text-gray-400" />

                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  required
                  autoComplete="new-password"
                  className="w-full p-3.5 outline-none bg-transparent text-sm"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  className="text-gray-400 hover:text-[#174C3C]"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl p-3">
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#174C3C] text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-[#103B2E] transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Creating Account..." : "Create Account"}
              {!loading && <ArrowRight size={19} />}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-7">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-[#174C3C] hover:underline"
            >
              Login
            </Link>
          </p>

          <p className="text-center text-xs text-gray-400 mt-5">
            By creating an account, you agree to our Terms & Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup;
