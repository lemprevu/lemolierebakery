import type { ReactNode } from "react";

export function FormField({
  label,
  htmlFor,
  error,
  children,
  className = "",
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="block font-sans text-sm text-noir/70">
        {label}
      </label>
      <div className="mt-1.5">{children}</div>
      {error && <p className="mt-1.5 font-sans text-xs text-rouge-fr">{error}</p>}
    </div>
  );
}

export const inputClass =
  "w-full rounded-sm border border-noir/20 bg-porcelaine px-4 py-3 font-sans text-base text-noir placeholder:text-noir/35 focus:border-orange focus:outline-none focus:ring-1 focus:ring-orange";
