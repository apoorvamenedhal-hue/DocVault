"use client";

import { useRouter } from "next/navigation";

export default function Topbar() {
  const router = useRouter();

  function logout() {
    localStorage.removeItem("token");
    router.push("/login");
  }

  return (
    <header className="bg-white shadow-md px-8 py-5 flex justify-between items-center">

      <h2 className="text-2xl font-bold text-black">
        Secure Document Management
      </h2>

      <div className="flex items-center gap-4">

        <div className="bg-indigo-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">
          A
        </div>

        <button
          onClick={logout}
          className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg transition"
        >
          Logout
        </button>

      </div>

    </header>
  );
}