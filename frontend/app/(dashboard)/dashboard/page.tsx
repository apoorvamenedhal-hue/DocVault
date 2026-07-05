"use client";

import { useEffect, useState } from "react";

export default function DashboardPage() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalDocuments: 0,
    totalShared: 0,
    totalVersions: 0,
  });

  const [loading, setLoading] = useState(true);

  async function loadDashboard() {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/dashboard`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (data.success) {
        setStats(data);
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <h1 className="text-3xl font-bold text-indigo-600">
          Loading Dashboard...
        </h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 p-10">

      <h1 className="text-4xl font-bold text-black mb-10">
        📊 Dashboard
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

        <div className="bg-blue-600 text-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-xl font-semibold">👥 Users</h2>
          <p className="text-4xl font-bold mt-4">
            {stats.totalUsers}
          </p>
        </div>

        <div className="bg-green-600 text-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-xl font-semibold">📄 Documents</h2>
          <p className="text-4xl font-bold mt-4">
            {stats.totalDocuments}
          </p>
        </div>

        <div className="bg-purple-600 text-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-xl font-semibold">🤝 Shared</h2>
          <p className="text-4xl font-bold mt-4">
            {stats.totalShared}
          </p>
        </div>

        <div className="bg-orange-600 text-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-xl font-semibold">🕒 Versions</h2>
          <p className="text-4xl font-bold mt-4">
            {stats.totalVersions}
          </p>
        </div>

      </div>

    </div>
  );
}