"use client";

import { useEffect, useState } from "react";

export default function SharedPage() {
  const [documents, setDocuments] = useState<any[]>([]);

  useEffect(() => {
    loadShared();
  }, []);

  async function loadShared() {
    const token = localStorage.getItem("token");

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/shared`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();

    if (data.success) {
      setDocuments(data.documents);
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 p-10">
      <h1 className="text-4xl font-bold mb-8 text-black">
        🤝 Shared With Me
      </h1>

      {documents.length === 0 ? (
        <p className="text-gray-600">
          No documents have been shared with you.
        </p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {documents.map((item: any) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <h2 className="text-2xl font-bold text-black">
                {item.document.title}
              </h2>

              <p className="text-gray-600 mt-2">
                {item.document.description}
              </p>

              <p className="mt-4 text-sm text-gray-500">
                Shared by: {item.document.owner.name}
              </p>

              <p className="text-sm text-indigo-600">
                Permission: {item.permission}
              </p>

              <a
                href={`${process.env.NEXT_PUBLIC_API_URL}${item.document.fileUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded-lg"
              >
                View Document
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}