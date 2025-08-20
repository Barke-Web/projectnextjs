import Link from "next/link";

export default function SignUpPage() {
  return (
    <main className="flex items-center justify-center h-screen bg-white">
      <div className="bg-[#ECDFCC] shadow-xl rounded-2xl p-8 w-[600px]">
        <h1 className="text-3xl font-bold text-center mb-6">SIGN UP</h1>

        <form className="flex flex-col space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">USERNAME</label>
            <input
              type="text"
              placeholder="Enter your username"
              className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-[#493628]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">PASSWORD</label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-[#493628]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">CONFIRM PASSWORD</label>
            <input
              type="password"
              placeholder="Confirm your password"
              className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-[#493628]"
            />
          </div>

          <button
            type="submit"
            className="bg-[#493628] text-white py-2 rounded-lg hover:bg-[#493628] transition"
          >
            Sign Up
          </button>

          {/* Use Link instead of <a> */}
          <p className="text-center mt-4">
            Already have an account?{" "}
            <Link href="/login" className="[#493628] hover:underline">
              Login
            </Link>
          </p>
        </form>
      </div>
    </main>
  );
}
