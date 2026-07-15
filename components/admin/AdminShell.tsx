"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ReactNode } from "react";

const NAV = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/requests", label: "Requests" },
  { href: "/admin/gallery", label: "Gallery" },
  { href: "/admin/settings", label: "Settings" },
];

export default function AdminShell({
  name,
  children,
}: {
  name: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const signOut = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-ivoire">
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-noir/10 bg-porcelaine px-5 py-3 lg:px-8">
        <div className="flex items-center gap-8">
          <Link href="/admin" className="font-serif text-lg text-noir">
            Le Molière <span className="font-sans text-xs uppercase tracking-[0.15em] text-noir/40">Admin</span>
          </Link>
          <nav className="hidden gap-6 sm:flex">
            {NAV.map((item) => {
              const active =
                item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`font-sans text-sm ${
                    active ? "font-medium text-orange" : "text-noir/60 hover:text-noir"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden font-sans text-sm text-noir/60 sm:inline">{name}</span>
          <button
            type="button"
            onClick={signOut}
            className="font-sans text-sm text-noir/60 underline decoration-noir/20 underline-offset-4 hover:text-noir"
          >
            Sign out
          </button>
        </div>
      </header>

      <nav className="flex gap-4 overflow-x-auto border-b border-noir/10 bg-porcelaine px-5 py-2 sm:hidden">
        {NAV.map((item) => (
          <Link key={item.href} href={item.href} className="whitespace-nowrap font-sans text-sm text-noir/70">
            {item.label}
          </Link>
        ))}
      </nav>

      <main className="mx-auto max-w-6xl px-5 py-8 lg:px-8 lg:py-10">{children}</main>
    </div>
  );
}
