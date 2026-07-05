"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menu = [
  { name: "Dashboard", href: "/dashboard", icon: "📊" },
  { name: "Documents", href: "/documents", icon: "📁" },
  { name: "Upload", href: "/upload", icon: "⬆️" },
  { name: "Shared", href: "/shared", icon: "🤝" },
  { name: "Users", href: "/admin", icon: "👥" },
  { name: "Audit", href: "/audit", icon: "📋" },
  { name: "Profile", href: "/profile", icon: "👤" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 min-h-screen bg-indigo-700 text-white p-6">
      <h1 className="text-3xl font-bold mb-10">📁 DocVault</h1>

      <nav className="space-y-3">
        {menu.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`block rounded-xl px-4 py-3 transition ${
              pathname === item.href
                ? "bg-white text-indigo-700 font-semibold"
                : "hover:bg-indigo-600"
            }`}
          >
            {item.icon} {item.name}
          </Link>
        ))}
      </nav>
    </aside>
  );
}