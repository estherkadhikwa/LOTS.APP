// src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import { collection, query, where, orderBy, onSnapshot, addDoc, doc, updateDoc, deleteDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebaseConfig";
import { useAuth } from "../contexts/AuthContext";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

export default function Dashboard() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const q = query(
      collection(db, "tasks"),
      where("ownerId", "==", user.uid),
      orderBy("createdAt", "desc")
    );
    const unsub = onSnapshot(q, (snap) => {
      const arr = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setTasks(arr);
      setLoading(false);
    }, (err) => {
      console.error("Snapshot error:", err);
      setLoading(false);
    });
    return unsub;
  }, [user]);

  const createTask = async ({ title, description }) => {
    if (!title || title.trim().length === 0) throw new Error("Title is required");
    await addDoc(collection(db, "tasks"), {
      title: title.trim(),
      description: description || "",
      ownerId: user.uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
  };

  const updateTask = async (id, updates) => {
    const ref = doc(db, "tasks", id);
    await updateDoc(ref, { ...updates, updatedAt: serverTimestamp() });
  };

  const deleteTask = async (id) => {
    await deleteDoc(doc(db, "tasks", id));
  };

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Your Tasks</h1>
      <TaskForm onCreate={createTask} />
      {loading ? <p>Loading...</p> : <TaskList tasks={tasks} onUpdate={updateTask} onDelete={deleteTask} />}
    </div>
  );
}
