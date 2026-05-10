"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "@/lib/auth";

const DEMO_CREDENTIALS = [
  { id: "ADMIN", label: "Admin", description: "full access (all modules)" },
  { id: "CUS-001", label: "CUS-001", description: "Ravi Krishnan (Tenant)" },
  { id: "CUS-002", label: "CUS-002", description: "Priya Sundaram (Owner)" },
  { id: "CUS-003", label: "CUS-003", description: "Aarav Mehta (Tenant)" },
];

export default function LoginPage() {
  const router = useRouter();
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await signIn(userId.trim(), password);
      if (result.success) {
        if (result.role === "ADMIN") {
          router.push("/admin/dashboard");
        } else {
          router.push("/customer/dashboard");
        }
      } else {
        setError(result.message || "Invalid credentials. Please try again.");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const useDemo = (id: string) => {
    setUserId(id);
    setPassword("demo123");
    setError("");
  };

  return (
    <main className="min-h-screen bg-[#ede8de] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Header Card */}
        <div className="bg-[#1a2235] rounded-t-2xl px-8 py-7 text-center">
          <h1 className="text-white text-2xl font-bold tracking-wide">
            AUM Sol Corp
          </h1>
          <p className="text-[#c9a84c] text-xs tracking-[0.2em] uppercase mt-1 font-medium">
            Property Management System
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-b-2xl shadow-xl px-8 py-8">
          <div className="mb-6">
            <h2 className="text-[#1a2235] text-lg font-semibold">
              Sign in to your account
            </h2>
            <p className="text-gray-400 text-sm mt-1">
              Role-based access · Admin and Customer portals
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="userId"
                className="block text-xs font-semibold text-[#1a2235] tracking-widest uppercase mb-1.5"
              >
                User ID
              </label>
              <input
                id="userId"
                type="text"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                placeholder="ADMIN  or  CUS-001"
                required
                className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[#c9a84c] focus:border-transparent transition"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-xs font-semibold text-[#1a2235] tracking-widest uppercase mb-1.5"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[#c9a84c] focus:border-transparent transition"
              />
            </div>

            {error && (
              <p className="text-red-500 text-sm bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#1a2235] hover:bg-[#263045] text-white font-semibold py-3 rounded-lg transition-colors duration-200 text-sm tracking-wide disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-6 border border-[#f0e8d0] bg-[#fdfaf4] rounded-xl p-4">
            <p className="text-[#c9a84c] text-[10px] font-bold tracking-[0.2em] uppercase flex items-center gap-1.5 mb-3">
              🔑 Demo Credentials
            </p>
            <div className="space-y-2">
              {DEMO_CREDENTIALS.map((cred) => (
                <div
                  key={cred.id}
                  className="flex items-center justify-between"
                >
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold text-[#1a2235]">
                      {cred.label}
                    </span>{" "}
                    · {cred.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => useDemo(cred.id)}
                    className="text-xs border border-[#c9a84c] text-[#c9a84c] hover:bg-[#c9a84c] hover:text-white px-2.5 py-0.5 rounded transition-colors duration-150 font-medium"
                  >
                    Use
                  </button>
                </div>
              ))}
            </div>
          </div>

          <p className="text-center text-gray-300 text-xs mt-6">
            Secure access · Backend-validated permissions enforced
          </p>
        </div>
      </div>
    </main>
  );
}