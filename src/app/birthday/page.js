"use client";

import { useState } from "react";

export default function AgeCalculator() {
  const [dob, setDob] = useState("");
  const [age, setAge] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();

    // convert string from input into a Date
    const birthDate = new Date(dob);
    const today = new Date();

    // calculate difference in years
    let years = today.getFullYear() - birthDate.getFullYear();

    // adjust if birthday hasn't happened yet this year
    if (
      today.getMonth() < birthDate.getMonth() ||
      (today.getMonth() === birthDate.getMonth() &&
        today.getDate() < birthDate.getDate())
    ) {
      years--;
    }

    setAge(years);
  }

  return (
    <main className="flex items-center justify-center h-screen bg-gray-100">
      <div className="bg-white p-6 rounded-lg shadow-md w-96">
        <h1 className="text-2xl font-bold text-center mb-4">Age Calculator</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            className="w-full border p-2 rounded-lg"
          />
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
          >
            Calculate
          </button>
        </form>

        {age !== null && (
          <p className="text-center mt-4 text-lg">You are {age} years old 🎉</p>
        )}
      </div>
    </main>
  );
}
