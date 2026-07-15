export default function SectionLabel({
  children,
  tone = "dark",
}: {
  children: string;
  tone?: "dark" | "light";
}) {
  return (
    <span
      className={`font-sans text-xs uppercase tracking-[0.3em] ${
        tone === "dark" ? "text-orange" : "text-orange-soft"
      }`}
    >
      {children}
    </span>
  );
}
