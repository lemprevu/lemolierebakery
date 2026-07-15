// Honest placeholder for sections where no real Le Molière photograph exists yet.
// Deliberately looks like a placeholder — never a stand-in meant to pass as a real photo.
export default function PlaceholderImage({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center border border-dashed border-noir/25 bg-porcelaine/60 ${className}`}
    >
      <span className="px-4 text-center font-sans text-xs uppercase tracking-[0.15em] text-noir/40">
        Photo coming soon — {label}
      </span>
    </div>
  );
}
