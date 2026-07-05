"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Register() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const change = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const register = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (data.success) {
        alert("Registration Successful!");

        // Clear form
        setForm({
          name: "",
          email: "",
          password: "",
        });

        // Redirect to Login page
        router.push("/login");
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Server Error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-600">

      <form
        onSubmit={register}
        className="bg-white shadow-2xl rounded-3xl p-10 w-[420px]"
      >
        <h1 className="text-4xl font-bold text-center text-gray-900">
          Create Account
        </h1>

        <p className="text-center text-gray-500 mt-2 mb-8">
          Register to access DocVault
        </p>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          className="w-full border rounded-xl p-4 mb-5 outline-none bg-white text-black placeholder-gray-500 focus:ring-2 focus:ring-indigo-500"
          value={form.name}
          onChange={change}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          className="w-full border rounded-xl p-4 mb-5 outline-none bg-white text-black placeholder-gray-500 focus:ring-2 focus:ring-indigo-500"
          value={form.email}
          onChange={change}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="w-full border rounded-xl p-4 mb-6 outline-none bg-white text-black placeholder-gray-500 focus:ring-2 focus:ring-indigo-500"
          value={form.password}
          onChange={change}
          required
        />

        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 transition text-white p-4 rounded-xl font-semibold"
        >
          Register
        </button>

        <div className="mt-6 text-center">
          <p className="text-gray-600">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-indigo-600 font-semibold hover:underline"
            >
              Login
            </Link>
          </p>
        </div>
      </form>

    </div>
  );
}