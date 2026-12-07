
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Repeat2,
  LockKeyhole,
  Eye,
  EyeOff,
  CheckCircle2,
  ArrowLeft,
  ShieldCheck,
} from "lucide-react";

function ResetPassword() {
  const { token } = useParams();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!password || !confirmPassword) {
      setError("Please fill in both password fields.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // Backend API integration will be added later.
    console.log({
      token,
      password,
      confirmPassword,
    });

    setSuccess(true);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FAF9F6] px-5 py-12">
      <div className="w-full max-w-md">

        {/* Brand */}
        <Link to="/" className="mb-9 flex items-center justify-center gap-2">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#174C3C] text-white">
            <Repeat2 size={23} />
          </div>
          <span className="text-2xl font-bold tracking-tight text-[#174C3C]">
            RentLoop
          </span>
        </Link>

        <div className="rounded-3xl border border-[#EEEAE1] bg-white p-7 shadow-sm sm:p-9">

          {!success ? (
            <>
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E7EFEA] text-[#174C3C]">
                <LockKeyhole size={30} />
              </div>

              <div className="text-center">
                <h1 className="text-2xl font-bold text-[#242824]">
                  Create New Password
                </h1>
                <p className="mt-3 text-sm leading-6 text-gray-500">
                  Your new password must be different from previously used
                  passwords.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="mt-8 space-y-5">

                {/* New Password */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    New Password
                  </label>

                  <div className="relative">
                    <LockKeyhole
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter new password"
                      className="w-full rounded-xl border border-[#E5E2DA] bg-[#FAF9F6] py-3.5 pl-11 pr-12 text-sm outline-none transition focus:border-[#174C3C]"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Confirm New Password
                  </label>

                  <div className="relative">
                    <LockKeyhole
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Confirm new password"
                      className="w-full rounded-xl border border-[#E5E2DA] bg-[#FAF9F6] py-3.5 pl-11 pr-12 text-sm outline-none transition focus:border-[#174C3C]"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>
                </div>

                <p className="text-xs text-gray-400">
                  Password must be at least 8 characters long.
                </p>

                {error && (
                  <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#174C3C] py-4 text-sm font-semibold text-white transition hover:bg-[#10392D]"
                >
                  Reset Password
                </button>
              </form>
            </>
          ) : (
            <div className="py-5 text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-600">
                <CheckCircle2 size={34} />
              </div>

              <h1 className="text-2xl font-bold text-[#242824]">
                Password Updated!
              </h1>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Your password has been successfully updated. You can now log
                in using your new password.
              </p>

              <Link
                to="/login"
                className="mt-8 block w-full rounded-xl bg-[#174C3C] py-4 text-sm font-semibold text-white transition hover:bg-[#10392D]"
              >
                Continue to Login
              </Link>
            </div>
          )}

          <div className="mt-7 flex items-center justify-center gap-2 border-t border-[#EEEAE1] pt-6 text-xs text-gray-400">
            <ShieldCheck size={16} className="text-[#174C3C]" />
            Your account security matters to us.
          </div>
        </div>

        <Link
          to="/login"
          className="mt-7 flex items-center justify-center gap-2 text-sm font-medium text-gray-500 transition hover:text-[#174C3C]"
        >
          <ArrowLeft size={16} />
          Back to Login
        </Link>
      </div>
    </div>
  );
}

export default ResetPassword;
