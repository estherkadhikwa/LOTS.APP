// src/components/TaskForm.jsx
import React, { useState } from "react";

export default function TaskForm({ onCreate }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (title.trim().length < 1) return setError("Title is required.");
    try {
      await onCreate({ title, description: desc });
      setTitle("");
      setDesc("");
    } catch (err) {
      setError(err.message || "Failed to create task.");
    }
  };

  return (
    <form onSubmit={submit} className="mb-4 space-y-2">
      {error && <div className="text-red-600">{error}</div>}
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" className="w-full p-2 border rounded"/>
      <textarea value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Description" className="w-full p-2 border rounded"/>
      <button className="px-3 py-2 bg-green-600 text-white rounded">Add Task</button>
    </form>
  );
}
