"use client";

import { useEffect, useState } from "react";

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null);

  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  async function loadProfile() {
    const token = localStorage.getItem("token");

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/profile`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();

    if (data.success) {
      setUser(data.user);
      setName(data.user.name);
    } else {
      alert(data.message);
    }
  }

  useEffect(() => {
    loadProfile();
  }, []);

  async function updateProfile() {
    const token = localStorage.getItem("token");

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/profile`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        name,
        password,
      }),
    });

    const data = await res.json();

    if (data.success) {
      alert("Profile Updated Successfully");
      loadProfile();
      setPassword("");
    } else {
      alert(data.message);
    }
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-3xl font-bold text-indigo-600">
          Loading Profile...
        </h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center items-center p-10">

      <div className="bg-white rounded-3xl shadow-2xl p-10 w-[500px]">

        <div className="flex flex-col items-center">

          <div className="w-28 h-28 rounded-full bg-indigo-600 text-white flex items-center justify-center text-5xl font-bold">
            {user.name.charAt(0).toUpperCase()}
          </div>

          <h1 className="text-3xl font-bold mt-5 text-black">
            {user.name}
          </h1>

          <p className="text-gray-500">
            {user.email}
          </p>

          <span className="mt-2 bg-indigo-600 text-white px-4 py-1 rounded-full">
            {user.role}
          </span>

        </div>

        <div className="mt-8">

          <label className="block text-black font-semibold mb-2">
            Name
          </label>

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border rounded-xl p-4 text-black mb-5"
          />

          <label className="block text-black font-semibold mb-2">
            New Password
          </label>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Leave blank to keep current password"
            className="w-full border rounded-xl p-4 text-black mb-6"
          />

          <button
            onClick={updateProfile}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white p-4 rounded-xl font-semibold"
          >
            Update Profile
          </button>

        </div>

        <div className="mt-8 text-center text-gray-500">
          Member Since
          <br />
          {new Date(user.createdAt).toLocaleDateString()}
        </div>

      </div>

    </div>
  );
}