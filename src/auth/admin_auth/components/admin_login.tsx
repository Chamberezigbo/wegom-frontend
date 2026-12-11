import React, { useState } from "react";
import { EyeOff, Eye } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../../slice/auth.slice";
import { useAdminLoginMutation } from "../../../cms/api/cms.api";
import { apiErrorMessage } from "../../../cms/api/cms.api";


const AdminLogin: React.FC = () => {
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [adminLogin, { isLoading: loading }] = useAdminLoginMutation();
  const navigate = useNavigate();
  // Toggle password visibility
  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  // Handle login
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const res = await adminLogin({ email, password }).unwrap();
      dispatch(loginSuccess({ role: "admin", email, token: res.data.accessToken }));
      navigate("/dashboard/content");
    } catch (err) {
      setError(apiErrorMessage(err, "Login failed. Please check your email and password."));
    }
  };

  return (
    <div className="w-full max-w-4xl p-4 font-inter">
      {/* <div className="custom-gradient hidden sm:block"></div>
      <div className="sm-custom-gradient sm:hidden"></div> */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-semibold text-[#333333]">Login</h2>
        <p className="text-base text-gray-500 mt-3">
          Login to access the admin account
        </p>
      </motion.div>

      <motion.form
        className="mt-6 space-y-5"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        onSubmit={handleLogin}
      >
        {/* Email Field */}
        {error && <p className="text-red-500">{error}</p>}

        <div className="main mt-5">
          <div className="flex items-center relative">
            <input
              type="email"
              name="email"
              id="email"
              required
              placeholder=""
              onChange={(e) => {
                setEmail(e.target.value);
              }}
            />
            <label className="block text-sm font-medium mb-1">Email</label>
          </div>
        </div>

        {/* Password Field */}
        <div className="relative password-field main">
          <div className="flex items-center relative mt-6">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              id="password"
              required
              placeholder=""
              onChange={(e) => {
                setPassword(e.target.value);
              }}
            />
            <label className="block text-sm font-medium mb-1">Password</label>
            <button
              type="button"
              className="absolute right-2 text-gray-400"
              onClick={togglePasswordVisibility}
            >
              {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
            </button>
          </div>
        </div>

        {/* AdminLogin Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#D4A95E] disabled:opacity-60 text-white py-3 rounded-sm font-semibold hover:bg-[#D4A95E]/90 cursor-pointer transition"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </motion.form>

    </div>
  );
};

export default AdminLogin;
