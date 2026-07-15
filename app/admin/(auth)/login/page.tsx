"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error ?? "Unable to sign in.");
      }
      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to sign in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-noir px-6">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <span className="font-serif text-2xl text-ivoire">Le Molière</span>
          <p className="mt-1 font-sans text-xs uppercase tracking-[0.2em] text-ivoire/45">
            Administration
          </p>
        </div>

        <form onSubmit={onSubmit} className="space-y-4 rounded-sm bg-ivoire p-8">
          <div>
            <label htmlFor="email" className="block font-sans text-sm text-noir/70">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full rounded-sm border border-noir/20 bg-porcelaine px-4 py-2.5 font-sans text-base focus:border-orange focus:outline-none focus:ring-1 focus:ring-orange"
            />
          </div>
          <div>
            <label htmlFor="password" className="block font-sans text-sm text-noir/70">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5 w-full rounded-sm border border-noir/20 bg-porcelaine px-4 py-2.5 font-sans text-base focus:border-orange focus:outline-none focus:ring-1 focus:ring-orange"
            />
          </div>
          {error && <p className="font-sans text-sm text-rouge-fr">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-sm bg-noir px-5 py-3 font-sans text-sm uppercase tracking-[0.15em] text-ivoire transition-colors hover:bg-orange disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}
