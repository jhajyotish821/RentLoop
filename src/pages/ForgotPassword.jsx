
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Repeat2,
  Mail,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Password reset API will be connected later.
    console.log({ email });
    setSubmitted(true);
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
              YOUR ACCOUNT, YOUR CONTROL
            </p>

            <h1 className="text-4xl font-bold leading-tight mb-6">
              Don't worry.
              <br />
              We've got you.
            </h1>

            <p className="text-white/75 leading-relaxed">
              Forgot your password? It happens. Follow a few simple steps
              to regain access to your RentLoop account.
            </p>

            <div className="mt-8 flex items-center gap-3">
              <ShieldCheck className="text-[#C6A66B]" size={24} />
              <span className="text-sm text-white/85">
                Secure account recovery
              </span>
            </div>
          </div>

          <p className="text-sm text-white/60">
            © 2026 RentLoop. All rights reserved.
          </p>
        </div>

        {/* Right Section */}
        <div className="p-7 sm:p-12 flex flex-col justify-center">
          <div className="md:hidden flex items-center gap-2 text-[#174C3C] mb-10">
            <Repeat2 size={28} />
            <span className="text-2xl font-bold">RentLoop</span>
          </div>

          {!submitted ? (
            <>
              <div className="w-14 h-14 rounded-2xl bg-[#174C3C]/10 flex items-center justify-center text-[#174C3C] mb-7">
                <Mail size={27} />
              </div>

              <h2 className="text-3xl font-bold text-[#242824]">
                Forgot Password?
              </h2>

              <p className="text-gray-500 mt-3 mb-8 leading-relaxed">
                No worries! Enter the email address associated with your
                account and we'll send you a password reset link.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-[#242824] mb-2">
                    Email Address
                  </label>

                  <div className="flex items-center border border-gray-200 rounded-xl px-4 focus-within:border-[#174C3C]">
                    <Mail size={19} className="text-gray-400" />

                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your registered email"
                      required
                      autoComplete="email"
                      className="w-full p-4 outline-none bg-transparent text-sm"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#174C3C] text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-[#103B2E] transition"
                >
                  Send Reset Link
                  <ArrowRight size={19} />
                </button>
              </form>
            </>
          ) : (
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center text-green-600 mx-auto mb-6">
                <CheckCircle2 size={34} />
              </div>

              <h2 className="text-3xl font-bold text-[#242824]">
                Request Submitted!
              </h2>

              <p className="text-gray-500 mt-4 leading-relaxed">
                Your password reset request has been submitted for:
              </p>

              <p className="font-semibold text-[#174C3C] mt-2 break-all">
                {email}
              </p>

              <p className="text-sm text-gray-500 mt-4">
                If this email is registered, you'll receive instructions
                to reset your password.
              </p>

              <button
                onClick={() => setSubmitted(false)}
                className="mt-7 text-sm font-semibold text-[#174C3C] hover:underline"
              >
                Try another email
              </button>
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-gray-100">
            <Link
              to="/login"
              className="flex items-center justify-center gap-2 text-sm font-semibold text-[#174C3C] hover:underline"
            >
              <ArrowLeft size={17} />
              Back to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
