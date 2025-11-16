"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ComplaintPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    location: "",
    disasterType: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  // FIXED TYPE
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // FIXED TYPE
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const res = await fetch("/api/complaint", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (res.ok) {
      setSuccess("Complaint submitted successfully!");
      setTimeout(() => router.push("/"), 1500);
    } else {
      alert(data.message || "Something went wrong");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800 p-5">
      <div className="w-full max-w-lg bg-gray-900/60 backdrop-blur-xl border border-gray-700 rounded-xl shadow-xl p-8 animate-fadeIn">
        
        <h1 className="text-3xl font-bold text-white text-center mb-6">
          Raise a Disaster Complaint
        </h1>

        {success && (
          <p className="text-green-400 text-center mb-4 text-lg font-semibold transition-all">
            {success}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="text-gray-300">Your Name</label>
            <input
              name="name"
              type="text"
              required
              onChange={handleChange}
              placeholder="Enter your name"
              className="mt-1 w-full p-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="text-gray-300">Location</label>
            <input
              name="location"
              type="text"
              required
              onChange={handleChange}
              placeholder="Where did it happen?"
              className="mt-1 w-full p-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="text-gray-300">Type of Disaster</label>
            <input
              name="disasterType"
              type="text"
              required
              onChange={handleChange}
              placeholder="Flood, Fire, Earthquake..."
              className="mt-1 w-full p-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="text-gray-300">Description</label>
            <textarea
              name="description"
              rows={4}
              required
              onChange={handleChange}
              placeholder="Describe what happened..."
              className="mt-1 w-full p-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full p-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-900 
                       rounded-lg text-white font-medium transition-all shadow-md 
                       hover:shadow-xl active:scale-[0.98]"
          >
            {loading ? "Submitting..." : "Submit Complaint"}
          </button>
        </form>
      </div>
    </div>
  );
}
