// src/pages/Signup.jsx
import React, { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState({ email: "", password: "", confirm: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => setData({ ...data, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!data.email || !data.password) return setError("Please fill all fields.");
    if (data.password.length < 6) return setError("Password must be >= 6 characters.");
    if (data.password !== data.confirm) return setError("Passwords do not match.");
    try {
      await signup(data.email, data.password);
      navigate("/");
    } catch (err) {
      setError(err.message || "Failed to create account.");
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 shadow rounded">
      <h2 className="text-xl font-semibold mb-4">Create an account</h2>
      {error && <div className="bg-red-100 p-2 mb-3 rounded text-red-700">{error}</div>}
      <form onSubmit={handleSubmit} className="space-y-3">
        <input name="email" placeholder="Email" value={data.email} onChange={handleChange} className="w-full p-2 border rounded"/>
        <input name="password" type="password" placeholder="Password" value={data.password} onChange={handleChange} className="w-full p-2 border rounded"/>
        <input name="confirm" type="password" placeholder="Confirm Password" value={data.confirm} onChange={handleChange} className="w-full p-2 border rounded"/>
        <button className="w-full p-2 bg-blue-600 text-white rounded">Sign up</button>
      </form>
    </div>
  );
}
