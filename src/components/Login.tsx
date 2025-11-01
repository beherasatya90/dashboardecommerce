// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import { motion } from "framer-motion";

// export default function LoginPage() {
//   const [formData, setFormData] = useState({ email: "", password: "" });
//   const router = useRouter();

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     // Fake auth: store a token and redirect to dashboard
//     // localStorage.setItem("auth_token", "demo_token");
//     // router.replace("/dashboard");
//   };

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gray-50">
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.4 }}
//         className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md"
//       >
//         <h2 className="text-2xl font-bold text-gray-800 text-center mb-2">
//           Welcome Back 👋
//         </h2>
//         <p className="text-gray-500 text-center mb-6">
//           Login to your dashboard account
//         </p>

//         <form onSubmit={handleSubmit} className="space-y-5">
//           <div>
//             <label
//               htmlFor="email"
//               className="block text-sm font-medium text-gray-700 mb-1"
//             >
//               Email Address
//             </label>
//             <input
//               type="email"
//               name="email"
//               id="email"
//               value={formData.email}
//               onChange={handleChange}
//               required
//               className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none text-blue-600"
//               placeholder="you@zohomail.com"
//             />
//           </div>

//           <div>
//             <label
//               htmlFor="password"
//               className="block text-sm font-medium text-gray-700 mb-1"
//             >
//               Password
//             </label>
//             <input
//               type="password"
//               name="password"
//               id="password"
//               value={formData.password}
//               onChange={handleChange}
//               required
//               className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none text-blue-600"
//               placeholder="••••••••"
//             />
//           </div>

//           <div className="flex items-center justify-between text-sm">
//             <label className="flex items-center space-x-2 text-gray-600">
//               <input type="checkbox" className="rounded text-blue-500" />
//               <span>Remember me</span>
//             </label>
//             {/* <a href="#" className="text-blue-600 hover:underline">
//               Forgot password?
//             </a> */}
//           </div>

//           <button
//             type="submit"
//             className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-xl font-semibold shadow-md transition-all cursor-pointer"
//           >
//             Sign In
//           </button>
//         </form>

//         {/* <p className="text-sm text-center text-gray-500 mt-6">
//           Don’t have an account?{" "}
//           <a href="#" className="text-blue-600 font-medium hover:underline">
//             Sign up
//           </a>
//         </p> */}
//       </motion.div>
//     </div>
//   );
// }

"use client";
import React, { useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import { useRouter, useSearchParams } from "next/navigation";
import { BASE_URL } from "@/config/config";

const Login = () => {

     const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const router = useRouter();
  const searchParams = useSearchParams();

    const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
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
      }

      setSuccess("Login successful!");

       const redirectPath = searchParams.get("redirect") || "/dashboard";
      setTimeout(() => {
        router.push(redirectPath);
      }, 800);
    } catch (err: any) {
      console.error("Login error:", err);
      setError(err.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="flex flex-wrap">
      {/* Left Section */}
      <div className="flex w-full flex-col md:w-1/2">
        <div className="flex justify-center pt-12 md:-mb-24 md:justify-start md:pl-12">
          <a
            href="#"
            className="border-b-gray-700 border-b-4 pb-2 text-2xl font-bold text-gray-900"
          >
            Ecom Admin
          </a>
        </div>

        <div className="lg:w-[28rem] mx-auto my-auto flex flex-col justify-center pt-8 md:justify-start md:px-6 md:pt-0">
          <p className="text-left text-3xl font-bold">Welcome back</p>
          <p className="mt-2 text-left text-gray-500">
            Welcome back, please enter your details.
          </p>

          {/* <button className="-2 mt-8 flex items-center justify-center rounded-md border px-4 py-1 outline-none ring-gray-400 ring-offset-2 transition focus:ring-2 hover:border-transparent hover:bg-black hover:text-white">
            <img
              className="mr-2 h-5"
              src="https://static.cdnlogo.com/logos/g/35/google-icon.svg"
              alt="Google logo"
            />
            Log in with Google
          </button> */}

          {/* <div className="relative mt-8 flex h-px place-items-center bg-gray-200">
            <div className="absolute left-1/2 h-6 w-14 -translate-x-1/2 bg-white text-center text-sm text-gray-500">
              or
            </div>
          </div> */}

          <form className="flex flex-col pt-3 md:pt-8"
          onSubmit={handleSubmit}>
            <div className="flex flex-col pt-4">
              <div className="focus-within:border-b-gray-500 relative flex overflow-hidden border-b-2 transition">
                <input
                  type="text"
                  id="login-mobile"
                  className="w-full flex-1 appearance-none border-gray-300 bg-white px-4 py-2 text-base text-gray-700 placeholder-gray-400 focus:outline-none"
                  placeholder="Mobile Number"
                    value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="mb-12 flex flex-col pt-4">
              <div className="focus-within:border-b-gray-500 relative flex overflow-hidden border-b-2 transition">
                <input
                  type="password"
                  id="login-password"
                  className="w-full flex-1 appearance-none border-gray-300 bg-white px-4 py-2 text-base text-gray-700 placeholder-gray-400 focus:outline-none"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

              {error && (
              <p className="text-red-500 text-sm text-center mb-2">{error}</p>
            )}
            {success && (
              <p className="text-green-600 text-sm text-center mb-2">
                {success}
              </p>
            )}

            <button
              type="submit"
               disabled={loading}
              className="w-full rounded-lg bg-gray-900 px-4 py-2 text-center text-base font-semibold text-white shadow-md ring-gray-500 ring-offset-2 transition focus:ring-2"
            >
              {loading ? "Logging in..." : "Log in"}
            </button>
          </form>

          {/* <div className="py-12 text-center">
            <p className="whitespace-nowrap text-gray-600">
              Don&apos;t have an account?{" "}
              <a
                href="#"
                className="underline-offset-4 font-semibold text-gray-900 underline"
              >
                Sign up for free.
              </a>
            </p>
          </div> */}
        </div>
      </div>

      {/* Right Section */}
      <div className="pointer-events-none relative hidden h-screen select-none bg-black md:block md:w-1/2">
        <div className="absolute bottom-0 z-10 px-8 text-white opacity-100">
          <p className="mb-8 text-3xl font-semibold leading-10">
            We work 10x faster than our competitors and stay consistent. While
            they&apos;re bogged down with technical debt, we&apos;re releasing
            new features.
          </p>
          <p className="mb-4 text-3xl font-semibold">John Elmond</p>
          <p>Founder, Emogue</p>
          <p className="mb-7 text-sm opacity-70">Web Design Agency</p>
        </div>
        <img
          
          src="/images/login_bg.png"
           alt="Right Section Illustration"
         className="w-full h-auto object-cover"
        />
      </div>
    </div>
  );
};

export default Login;