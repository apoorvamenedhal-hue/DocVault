"use client";

import { useState } from "react";
import { login } from "@/lib/api";
import { useRouter } from "next/navigation";
import Link from "next/link";
export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    try {
      const res = await login({
        email,
        password,
      });

      console.log("LOGIN RESPONSE:", res);

      if (res.success) {
        localStorage.setItem("token", res.token);

        console.log(
          "TOKEN SAVED:",
          localStorage.getItem("token")
        );

        alert("Login Successful");

        router.push("/dashboard");
      } else {
        alert(res.message);
      }
    } catch (err) {
      console.error(err);
      alert("Server Error");
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-600 flex items-center justify-center">
      <div className="bg-white rounded-3xl shadow-2xl p-10 w-[420px]">
        <h1 className="text-4xl font-bold text-center text-gray-800">
          DocVault
        </h1>

        <p className="text-center text-gray-500 mt-2 mb-8">
          Secure Document Management
        </p>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email Address"
            className="w-full border rounded-xl p-4 mb-5 outline-none focus:ring-2 focus:ring-indigo-500 text-black placeholder-gray-500 bg-white"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full border rounded-xl p-4 mb-6 outline-none focus:ring-2 focus:ring-indigo-500 text-black placeholder-gray-500 bg-white"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 transition text-white p-4 rounded-xl font-semibold"
          >
            Login
          </button>
        </form>
        <div className="mt-6 text-center">
  <p className="text-gray-600">
    Don't have an account?{" "}
    <Link
      href="/register"
      className="text-indigo-600 font-semibold hover:underline"
    >
      Register
    </Link>
  </p>
</div>
      </div>
      
    </div>
  );
}