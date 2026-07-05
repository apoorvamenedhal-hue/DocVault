"use client";

import { useEffect, useState } from "react";

export default function AuditPage() {
interface AuditLog {
  id: string;
  action: string;
  createdAt: string;
  user?: {
    name: string;
  };
}

const [logs, setLogs] = useState<AuditLog[]>([]);
  async function loadLogs() {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/audit`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (data.success) {
        setLogs(data.logs);
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Failed to load audit logs");
    }
  }

  useEffect(() => {
    loadLogs();
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 p-10">
      <h1 className="text-4xl font-bold mb-8 text-black">
        📋 Audit Logs
      </h1>

      {logs.length === 0 ? (
        <div className="bg-white rounded-xl shadow p-8 text-center text-gray-600">
          No audit logs found.
        </div>
      ) : (
        <div className="space-y-4">
          {logs.map((log) => (
            <div
              key={log.id}
              className="bg-white rounded-xl shadow p-5"
            >
              <h2 className="font-bold text-lg text-black">
                {log.action}
              </h2>

              <p className="text-gray-600">
                User: {log.user?.name}
              </p>

              <p className="text-gray-500 text-sm">
                {new Date(log.createdAt).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}