// src/components/TaskList.jsx
import React from "react";
import TaskCard from "./TaskCard";

export default function TaskList({ tasks, onUpdate, onDelete }) {
  if (!tasks.length) return <p className="text-gray-500">No tasks yet — add one above.</p>;
  return (
    <div className="grid gap-3">
      {tasks.map(t => <TaskCard key={t.id} task={t} onUpdate={onUpdate} onDelete={onDelete} />)}
    </div>
  );
}

// src/components/TaskCard.jsx
import React, { useState } from "react";

export default function TaskCard({ task, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [desc, setDesc] = useState(task.description || "");

  const save = async () => {
    if (!title.trim()) return alert("Title required");
    try {
      await onUpdate(task.id, { title: title.trim(), description: desc });
      setEditing(false);
    } catch (err) {
      alert(err.message || "Update failed");
    }
  };

  return (
    <div className="p-3 border rounded shadow-sm bg-white">
      {editing ? (
        <>
          <input value={title} onChange={(e)=>setTitle(e.target.value)} className="w-full p-1 border rounded mb-2"/>
          <textarea value={desc} onChange={(e)=>setDesc(e.target.value)} className="w-full p-1 border rounded mb-2"/>
          <div className="flex gap-2">
            <button onClick={save} className="px-3 py-1 bg-blue-600 text-white rounded">Save</button>
            <button onClick={()=>setEditing(false)} className="px-3 py-1 bg-gray-200 rounded">Cancel</button>
          </div>
        </>
      ) : (
        <>
          <h3 className="text-lg font-semibold">{task.title}</h3>
          <p className="text-sm text-gray-600">{task.description}</p>
          <div className="mt-2 flex gap-2">
            <button onClick={() => setEditing(true)} className="px-2 py-1 bg-yellow-300 rounded">Edit</button>
            <button onClick={() => onDelete(task.id)} className="px-2 py-1 bg-red-400 text-white rounded">Delete</button>
          </div>
        </>
      )}
    </div>
  );
}
