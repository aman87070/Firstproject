"use client";

import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { register } from "@/app/userSlice";
import { Eye, EyeOff } from "lucide-react";
import { FaGoogle, FaFacebook } from "react-icons/fa";

export default function RegisterPage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const users = useSelector((state) => state.user.users);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    let errs = {};
    if (!formData.name) errs.name = "Name is required";
    if (!formData.email) errs.email = "Email is required";
    if (!formData.password) errs.password = "Password is required";
    if (formData.password !== formData.confirmPassword)
      errs.confirmPassword = "Passwords do not match";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    const exists = users.find(
      (u) => u.email.toLowerCase() === formData.email.toLowerCase()
    );
    if (exists) {
      setErrors((prev) => ({ ...prev, email: "Email already registered" }));
      return;
    }

    dispatch(register(formData));
    alert("Registered Successfully!");
    router.push("/signIn");
  };
  // try {
  //   dispatch(register(formData));
  //   alert("Registered Successfully!");
  //   router.push("/signIn");
  // } catch (err) {
  //   setErrors({ email: err.messege });
  // }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm"
      >
        <h2 className="text-2xl font-semibold text-center mb-4">
          Registration
        </h2>

        {/* Name */}
        <div className="mb-3">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Name
          </label>
          <input
            name="name"
            type="text"
            className="block w-full px-3 py-2 border border-gray-300 rounded-md"
            placeholder="Enter Name"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <p className="text-red-500 text-xs">{errors.name}</p>}
        </div>

        {/* Email */}
        <div className="mb-3">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email / Login Id
          </label>
          <input
            name="email"
            type="email"
            className="block w-full px-3 py-2 border border-gray-300 rounded-md"
            placeholder="you@example.com"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && (
            <p className="text-red-500 text-xs">{errors.email}</p>
          )}
        </div>

        {/* Password */}
        <div className="mb-3 relative">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Password
          </label>
          <input
            name="password"
            type={showPassword ? "text" : "password"}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md pr-10"
            placeholder="Enter Password"
            value={formData.password}
            onChange={handleChange}
          />
          <button
            type="button"
            className="absolute right-3 top-9 text-gray-500"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
          {errors.password && (
            <p className="text-red-500 text-xs">{errors.password}</p>
          )}
        </div>

        {/* Confirm Password */}
        <div className="mb-3 relative">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Confirm Password
          </label>
          <input
            name="confirmPassword"
            type={showConfirmPassword ? "text" : "password"}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md pr-10"
            placeholder="Re-enter Password"
            value={formData.confirmPassword}
            onChange={handleChange}
          />
          <button
            type="button"
            className="absolute right-3 top-9 text-gray-500"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
          >
            {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
          {errors.confirmPassword && (
            <p className="text-red-500 text-xs">{errors.confirmPassword}</p>
          )}
        </div>

        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600 transition"
        >
          Register
        </button>
        <p className="text-center text-gray-600 mt-3 text-sm">
          Already have an account?{" "}
          <a href="/signIn" className="text-blue-600 hover:underline">
            Login
          </a>
        </p>

        {/* Social Login */}
        <div className="mt-2 flex flex-col gap-1">
          <button
            type="button"
            className="flex items-center justify-center gap-2 border border-gray-300 rounded-lg py-2 w-full hover:bg-gray-50 transition"
          >
            <FaGoogle className="text-red-500 text-lg" />
            <span className="text-gray-700 font-medium">Login with Google</span>
          </button>

          <button
            type="button"
            className="flex items-center justify-center gap-2 border border-gray-300 rounded-lg py-2 w-full hover:bg-gray-50 transition"
          >
            <FaFacebook className="text-blue-600 text-lg" />
            <span className="text-gray-700 font-medium">
              Login with Facebook
            </span>
          </button>
        </div>
      </form>
    </div>
  );
}
