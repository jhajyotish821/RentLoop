
import { FaGoogle, FaFacebookF } from "react-icons/fa";

function SocialLogin() {
  const handleSocialLogin = (provider) => {
    alert(`${provider} authentication will be connected with backend.`);
  };

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={() => handleSocialLogin("Google")}
        className="w-full flex items-center justify-center gap-3 border border-gray-200 rounded-xl py-3.5 font-semibold text-[#242824] hover:bg-gray-50 hover:border-gray-300 transition"
      >
        <FaGoogle size={19} className="text-[#DB4437]" />
        Continue with Google
      </button>

      <button
        type="button"
        onClick={() => handleSocialLogin("Facebook")}
        className="w-full flex items-center justify-center gap-3 border border-gray-200 rounded-xl py-3.5 font-semibold text-[#242824] hover:bg-gray-50 hover:border-gray-300 transition"
      >
        <FaFacebookF size={19} className="text-[#1877F2]" />
        Continue with Facebook
      </button>
    </div>
  );
}

export default SocialLogin;
