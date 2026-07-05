"use client";

import { useState } from "react";

export default function UploadPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);

  async function uploadDocument(e: any) {
    e.preventDefault();

    if (!file) {
      alert("Please select a file");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("file", file);

    const token = localStorage.getItem("token");

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/documents/upload`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    const data = await res.json();

    if (data.success) {
      alert("Document uploaded successfully!");
      setTitle("");
      setDescription("");
      setFile(null);
    } else {
      alert(data.message);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <form
        onSubmit={uploadDocument}
        className="bg-white p-8 rounded-xl shadow-lg w-[450px]"
      >
        <h1 className="text-3xl font-bold mb-6 text-center text-black">
          Upload Document
        </h1>

        <input
          type="text"
          placeholder="Title"
          className="w-full border p-3 rounded mb-4 text-black"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Description"
          className="w-full border p-3 rounded mb-4 text-black"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="file"
          className="w-full mb-4 text-black"
          onChange={(e) => {
            if (e.target.files) {
              setFile(e.target.files[0]);
            }
          }}
        />

        <button
          className="w-full bg-blue-600 text-white p-3 rounded-lg"
          type="submit"
        >
          Upload
        </button>
      </form>
    </div>
  );
}