"use client";

import { useEffect, useState } from "react";

export default function DocumentsPage() {
  const [documents, setDocuments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
const [showHistory, setShowHistory] = useState(false);
const [versions, setVersions] = useState<any[]>([]);
  async function loadDocuments() {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/documents`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (data.success) {
        setDocuments(data.documents);
      }
    } catch (error) {
      console.error(error);
      alert("Failed to load documents");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDocuments();
  }, []);

  async function deleteDocument(id: string) {
    const confirmDelete = confirm(
      "Are you sure you want to delete this document?"
    );

    if (!confirmDelete) return;

    const token = localStorage.getItem("token");

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/documents/${id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await res.json();

    if (data.success) {
      alert("Document Deleted Successfully");
      loadDocuments();
    } else {
      alert(data.message);
    }
  }

  async function editDocument(doc: any) {
    const title = prompt("Enter new title", doc.title);

    if (!title) return;

    const description = prompt(
      "Enter new description",
      doc.description
    );

    const token = localStorage.getItem("token");

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/documents/${doc.id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title,
          description,
        }),
      }
    );

    const data = await res.json();

    if (data.success) {
      alert("Document Updated Successfully");
      loadDocuments();
    } else {
      alert(data.message);
    }
  }

  async function shareDocument(documentId: string) {
    const email = prompt("Enter the email of the user");

    if (!email) return;

    const permission = prompt(
      "Permission (VIEW or EDIT)",
      "VIEW"
    );

    if (!permission) return;

    const token = localStorage.getItem("token");

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/share`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        documentId,
        email,
        permission,
      }),
    });

    const data = await res.json();

    if (data.success) {
      alert("Document Shared Successfully");
    } else {
      alert(data.message);
    }
  }

  const filteredDocuments = documents.filter((doc: any) => {
    return (
      doc.title.toLowerCase().includes(search.toLowerCase()) ||
      (doc.description || "")
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  });
  async function viewHistory(documentId: string) {
  try {
    const token = localStorage.getItem("token");

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/versions/${documentId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await res.json();

    if (data.success) {
      setVersions(data.versions);
      setShowHistory(true);
    } else {
      alert(data.message);
    }
  } catch (error) {
    console.error(error);
    alert("Failed to load history");
  }
}

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <h1 className="text-3xl font-bold text-indigo-600">
          Loading Documents...
        </h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 p-10">

      <div className="flex justify-between items-center mb-8">

        <h1 className="text-4xl font-bold text-black">
          📁 My Documents
        </h1>

        <span className="bg-indigo-600 text-white px-5 py-2 rounded-full">
          {documents.length} Documents
        </span>

      </div>

      <input
        type="text"
        placeholder="🔍 Search documents..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-4 rounded-xl border border-gray-300 bg-white text-black mb-8 outline-none focus:ring-2 focus:ring-indigo-500"
      />

      {filteredDocuments.length === 0 ? (
        <div className="bg-white rounded-xl shadow-lg p-10 text-center">

          <h2 className="text-2xl font-bold text-gray-700">
            No Documents Found
          </h2>

          <p className="text-gray-500 mt-3">
            Upload a document or change your search.
          </p>

        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {filteredDocuments.map((doc: any) => (

            <div
              key={doc.id}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition"
            >

              <h2 className="text-2xl font-bold text-black">
                {doc.title}
              </h2>

              <p className="text-gray-600 mt-3">
                {doc.description || "No description"}
              </p>

              <div className="mt-4 text-sm text-gray-500">

                <p>
                  👤 <strong>Owner:</strong> {doc.owner?.name}
                </p>

                <p className="mt-2">
                  📅 {new Date(doc.createdAt).toLocaleDateString()}
                </p>

              </div>

              <div className="grid grid-cols-3 gap-2 mt-6">

                <a
                  href={`${process.env.NEXT_PUBLIC_API_URL}${doc.fileUrl}`}
                  target="_blank"
                  className="bg-blue-600 text-white py-2 rounded-lg text-center hover:bg-blue-700"
                >
                  View
                </a>

                <button
                  onClick={() => editDocument(doc)}
                  className="bg-yellow-500 text-white py-2 rounded-lg hover:bg-yellow-600"
                >
                  Edit
                </button>

                <button
                  onClick={() => shareDocument(doc.id)}
                  className="bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
                >
                  Share
                </button>

                <button
                  onClick={() => deleteDocument(doc.id)}
                  className="bg-red-600 text-white py-2 rounded-lg hover:bg-red-700"
                >
                  Delete
                </button>
                <button
  onClick={() => viewHistory(doc.id)}
  className="bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700"
>
  History
</button>

              </div>

            </div>

          ))}

        </div>
      )}{showHistory && (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

    <div className="bg-white rounded-2xl w-[650px] max-h-[80vh] overflow-y-auto shadow-2xl p-8">

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-3xl font-bold text-black">
          📜 Version History
        </h2>

        <button
          onClick={() => setShowHistory(false)}
          className="text-red-600 text-2xl font-bold"
        >
          ✕
        </button>

      </div>

      {versions.length === 0 ? (

        <div className="text-center text-gray-500 py-10">
          No version history found.
        </div>

      ) : (

        versions.map((version: any) => (

          <div
            key={version.id}
            className="border rounded-xl p-5 mb-4 hover:bg-gray-50"
          >

            <h3 className="text-xl font-bold text-indigo-700">
              Version {version.version}
            </h3>

            <p className="mt-2 text-black">
              <strong>Title:</strong> {version.title}
            </p>

            <p className="text-gray-600 mt-1">
              <strong>Description:</strong>{" "}
              {version.description || "No description"}
            </p>

            <p className="text-sm text-gray-500 mt-3">
              {new Date(version.createdAt).toLocaleString()}
            </p>

          </div>

        ))

      )}

    </div>

  </div>
)}

    </div>
  );
}