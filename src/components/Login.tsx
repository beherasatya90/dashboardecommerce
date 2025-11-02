"use client";
import React, { useState } from "react";
import axios, { AxiosError } from "axios";
import Cookies from "js-cookie";
import { BASE_URL } from "@/config/config";
import { useRouter } from "next/navigation";

const Login: React.FC = () => {
  const router = useRouter()
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const res = await axios.post(`${BASE_URL}/api/web/v1/admin/login`, {
        mobile,
        password,
      });

      const result = res?.data;
      console.log("Login Response:", result);

      if (result?.data) {
        Cookies.set("EMP_authToken", result.data.authToken);
        Cookies.set("EMP_name", result.data.name);
        Cookies.set("EMP_CurrentID", result.data.id);

        setMessage("✅ Login successful! Redirecting...");
        // window.location.href = "/dashboard";
        router.push("/dashboard")
      } else {
        setMessage("❌ Invalid credentials");
      }
    } catch (error) {
  const err = error as AxiosError<{ message?: string }>;
  console.error("Login Error:", err);

  if (err.response?.data?.message) {
    setMessage(`❌ ${err.response.data.message}`);
  } else if (err.message) {
    setMessage(`❌ ${err.message}`);
  } else {
    setMessage("❌ Something went wrong, try again.");
  }
}

  };

  return (
    <>
      <div className="flex min-h-screen w-full items-center justify-center text-gray-600 bg-gray-50">
        <div className="relative">
          {/* Background Patterns */}
          <div className="hidden sm:block h-56 w-56 text-indigo-300 absolute a-z-10 -left-20 -top-20">
            <svg
              id="patternId"
              width="100%"
              height="100%"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <pattern
                  id="a"
                  patternUnits="userSpaceOnUse"
                  width="40"
                  height="40"
                  patternTransform="scale(0.6) rotate(0)"
                >
                  <rect x="0" y="0" width="100%" height="100%" fill="none" />
                  <path
                    d="M11 6a5 5 0 01-5 5 5 5 0 01-5-5 5 5 0 015-5 5 5 0 015 5"
                    strokeWidth="1"
                    fill="currentColor"
                  />
                </pattern>
              </defs>
              <rect width="800%" height="800%" fill="url(#a)" />
            </svg>
          </div>

          <div className="hidden sm:block h-28 w-28 text-indigo-300 absolute a-z-10 -right-20 -bottom-20">
            <svg
              id="patternId"
              width="100%"
              height="100%"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <pattern
                  id="b"
                  patternUnits="userSpaceOnUse"
                  width="40"
                  height="40"
                  patternTransform="scale(0.5) rotate(0)"
                >
                  <rect x="0" y="0" width="100%" height="100%" fill="none" />
                  <path
                    d="M11 6a5 5 0 01-5 5 5 5 0 01-5-5 5 5 0 015-5 5 5 0 015 5"
                    strokeWidth="1"
                    fill="currentColor"
                  />
                </pattern>
              </defs>
              <rect width="800%" height="800%" fill="url(#b)" />
            </svg>
          </div>

          {/* Login Card */}
          <div className="relative flex flex-col sm:w-[30rem] rounded-lg border-gray-400 bg-white shadow-lg px-4">
            <div className="flex-auto p-6">
              {/* Logo */}
              <div className="mb-10 flex items-center justify-center">
                <a
                  href="#"
                  className="flex items-center gap-2 text-indigo-500 no-underline hover:text-indigo-500"
                >
                  <span className="text-3xl font-black tracking-tight">
                    Ecom-Admin
                  </span>
                </a>
              </div>

              <h4 className="mb-2 font-medium text-gray-700 xl:text-xl">
                Welcome to Cluenuts-Ecom!
              </h4>
              <p className="mb-6 text-gray-500">
                Please sign in to access your account
              </p>

              {/* Login Form */}
              <form onSubmit={handleSubmit} className="mb-4">
                <div className="mb-4">
                  <label
                    htmlFor="mobile"
                    className="mb-2 inline-block text-xs font-medium uppercase text-gray-700"
                  >
                    Mobile
                  </label>
                  <input
                    type="text"
                    id="mobile"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    className="block w-full cursor-text appearance-none rounded-md border border-gray-400 bg--100 py-2 px-3 text-sm outline-none focus:border-indigo-500 focus:bg-white focus:text-gray-600 focus:shadow"
                    placeholder="Enter your mobile number"
                    required
                  />
                </div>

                <div className="mb-4">
                  <div className="flex justify-between">
                    <label
                      className="mb-2 inline-block text-xs font-medium uppercase text-gray-700"
                      htmlFor="password"
                    >
                      Password
                    </label>
                    <a
                      href="#"
                      className="cursor-pointer text-indigo-500 no-underline hover:text-indigo-500"
                    >
                      <small>Forgot Password?</small>
                    </a>
                  </div>

                  <div className="relative flex w-full flex-wrap items-stretch">
                    <input
                      type="password"
                      id="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="relative block flex-auto cursor-text appearance-none rounded-md border border-gray-400 bg--100 py-2 px-3 text-sm outline-none focus:border-indigo-500 focus:bg-white focus:text-gray-600 focus:shadow"
                      placeholder="············"
                      required
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <div className="block">
                    <input
                      className="mt-1 mr-2 h-5 w-5 appearance-none rounded border border-gray-300 shadow checked:bg-indigo-500 focus:border-indigo-500"
                      type="checkbox"
                      id="remember-me"
                      defaultChecked
                    />
                    <label className="inline-block" htmlFor="remember-me">
                      Remember Me
                    </label>
                  </div>
                </div>

                <div className="mb-4">
                  <button
                    disabled={loading}
                    className={`grid w-full cursor-pointer select-none rounded-md border border-indigo-500 bg-indigo-500 py-2 px-5 text-center align-middle text-sm text-white shadow 
                      hover:border-indigo-600 hover:bg-indigo-600 focus:border-indigo-600 focus:bg-indigo-600 focus:shadow-none ${
                        loading ? "opacity-70 cursor-not-allowed" : ""
                      }`}
                    type="submit"
                  >
                    {loading ? "Signing in..." : "Sign in"}
                  </button>
                </div>

                {message && (
                  <p
                    className={`text-sm mt-2 text-center ${
                      message.includes("✅")
                        ? "text-green-600"
                        : "text-red-500 font-medium"
                    }`}
                  >
                    {message}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
