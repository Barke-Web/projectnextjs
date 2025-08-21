"use client";

import Link from "next/link";
import { useState } from "react"; 
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = form.get("email");
    const password = form.get("password");

    try {
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false,
        // credentials:true,
      });

      if (res?.error) {
        toast.error("Invalid email or password");
        setError("Invalid email or password");
      } else {
        toast.success("Login successful! Redirecting...");
        router.push("dashboard");
      }
    } catch (error) {
      console.error("Sign in error:", error);
      toast.error("An error occurred during sign in");
      setError("An error occurred during sign in");
    }
  }

  return (
    <main className="flex items-center justify-center h-screen bg-white">
      <div className="bg-[#ECDFCC] shadow-xl rounded-2xl p-8 w-[600px]">
        <h1 className="text-3xl font-bold text-center mb-6">SIGN IN</h1>

        <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium w-1/3">EMAIL</label>
            <input
              type="text"
              name="email"
              placeholder="Enter your email"
              className="w-2/3 p-2 border rounded focus:outline-none focus:ring-2 focus:ring-[#493628]"
              required
            />
          </div>

          <div className="flex items-center justify-between">
            <label className="text-sm font-medium w-1/3">PASSWORD</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              className="w-2/3 p-2 border rounded focus:outline-none focus:ring-2 focus:ring-[#493628]"
              required
            />
          </div>

          {error && <p className="text-red-600 text-center">{error}</p>}

          <button
            type="submit"
            className="bg-[#493628] text-white py-2 rounded-lg hover:bg-[#3a2a1f] transition mt-4"
            // onSubmit={handleSubmit}
          >
            Login
          </button>
          
          <p className="text-center mt-4">
            <Link href="/blog" className="text-[#493628] hover:underline">
              Forgot Password
            </Link>
          </p>
        </form>
      </div>
    </main>
  );
}