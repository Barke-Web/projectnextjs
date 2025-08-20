"use client";

import { useState } from "react";
import {NavigationMenu} from "@/components/ui/navigation-menu";
// import {NavigationMenu} from "../../components/ui/navigation-menu";

export default function Dashboard() {
  const [result, setResult] = useState(null); 

  function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      department: formData.get("department"),
      gender: formData.get("gender"),
    };
    setResult(data);
  }

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-white">
      {/* ✅ Navigation bar at the top */}
      <NavigationMenu />

      <div className="bg-[#ECDFCC] shadow-xl rounded-2xl p-8 w-[600px] mt-6">
        <h1 className="text-3xl font-bold text-center mb-6">FORM</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="name"
            type="text"
            placeholder="Enter your name"
            className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-[#493628]"
          />

          <select
            name="department"
            defaultValue=""
            className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-[#493628]"
          >
            <option value="" disabled hidden>
              Select department
            </option>
            <option value="Computer Science">Computer Science</option>
            <option value="Business">Business</option>
            <option value="Engineering">Engineering</option>
          </select>

          <div className="flex gap-4">
            <label>
              <input type="radio" name="gender" value="Male" /> Male
            </label>
            <label>
              <input type="radio" name="gender" value="Female" /> Female
            </label>
          </div>

          <button
            type="submit"
            className="w-full bg-[#493628] text-white py-2 rounded-lg hover:bg-[#3a2d22]"
          >
            Submit
          </button>
        </form>

        {result && (
          <div className="mt-6 p-4 bg-gray-50 rounded-lg shadow-inner">
            <h2 className="text-lg font-semibold mb-2">Submission Result:</h2>
            <p><strong>Name:</strong> {result.name}</p>
            <p><strong>Department:</strong> {result.department}</p>
            <p><strong>Gender:</strong> {result.gender}</p>
            <p className="text-center"><strong>WELCOME</strong></p>
          </div>
        )}
      </div>
    </main>
  );
}