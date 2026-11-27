import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import SocialLogin from "../components/SocialLogin";
import {
  Repeat2,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  UserRound,
} from "lucide-react";

function Login() {
  const [role, setRole] = useState("user");
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Backend authentication will be connected later.
    console.log({ ...formData, role });
    alert(`${role === "admin" ? "Admin" : "User"} login API coming soon!`);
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
              DON'T BUY. JUST RENT.
            </p>

            <h1 className="text-4xl font-bold leading-tight mb-6">
              Everything you need,
              <br />
              just a rental away.
            </h1>

            <p className="text-white/75 leading-relaxed">
              Discover a smarter way to rent and share. Access thousands of
              useful products or earn by listing things you own.
            </p>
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

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-[#242824]">Welcome back!</h2>
            <p className="text-gray-500 mt-2">
              Sign in to continue to your RentLoop account.
            </p>
          </div>

          {/* Role Selection */}
          <div className="mb-7">
            <label className="block text-sm font-semibold text-[#242824] mb-3">
              Login as
            </label>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRole("user")}
                className={`flex items-center justify-center gap-2 p-4 rounded-xl border transition ${
                  role === "user"
                    ? "border-[#174C3C] bg-[#174C3C]/5 text-[#174C3C]"
                    : "border-gray-200 text-gray-500 hover:border-gray-400"
                }`}
              >
                <UserRound size={20} />
                <span className="font-semibold">User</span>
              </button>

              <button
                type="button"
                onClick={() => setRole("admin")}
                className={`flex items-center justify-center gap-2 p-4 rounded-xl border transition ${
                  role === "admin"
                    ? "border-[#174C3C] bg-[#174C3C]/5 text-[#174C3C]"
                    : "border-gray-200 text-gray-500 hover:border-gray-400"
                }`}
              >
                <ShieldCheck size={20} />
                <span className="font-semibold">Admin</span>
              </button>
            </div>
          </div>

          {/* Login Form */}
          {role === "user" && (
            <>
              <SocialLogin />

              <div className="flex items-center gap-4 my-6">
                <div className="flex-1 border-t border-gray-200" />
                <span className="text-xs text-gray-400">
                  OR CONTINUE WITH EMAIL
                </span>
                <div className="flex-1 border-t border-gray-200" />
              </div>
            </>
          )}
          <form onSubmit={handleSubmit} className="space-y-5">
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
                  className="w-full p-4 outline-none bg-transparent text-sm"
                />
              </div>
            </div>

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
                  placeholder="Enter your password"
                  required
                  className="w-full p-4 outline-none bg-transparent text-sm"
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

            <div className="flex justify-end">
              <Link
                to="/forgot-password"
                className="text-sm font-medium text-[#174C3C] hover:underline"
              >
                Forgot Password?
              </Link>
            </div>

            <button
              type="submit"
              className="w-full bg-[#174C3C] text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-[#103B2E] transition"
            >
              Login as {role === "admin" ? "Admin" : "User"}
              <ArrowRight size={19} />
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-8">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="font-semibold text-[#174C3C] hover:underline"
            >
              Create Account
            </Link>
          </p>

          <p className="text-center text-xs text-gray-400 mt-6">
            By continuing, you agree to our Terms & Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
