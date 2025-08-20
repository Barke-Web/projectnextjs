"use client";

import { useState } from "react";

export default function NameForm() {
  const [name, setName] = useState(""); // variable to store input
  const [message, setMessage] = useState("");

  // function runs when form is submitted
  function handleSubmit(e) {
    e.preventDefault(); // stop page refresh
    setMessage("Hello " + name + " 👋");
  }

  return (
    <div className="p-6 flex justify-center">
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)} // store input
          className="border p-2 rounded"
        />

        <div className="flex justify-center">
        <button 
          type="submit" 
          className="bg-green-600 text-white px-4 py-2 rounded center"
        >
          Submit
        </button>
        </div>
      </form>
      {/* show message after submit */}
      <p className="mt-4 text-lg">{message}</p>
    </div>
  );
}
