export default function PhraseFrench({
  children,
  tone = "dark",
  className = "",
}: {
  children: string;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <p
      className={`font-serif text-lg italic leading-relaxed ${
        tone === "dark" ? "text-noir/75" : "text-ivoire/80"
      } ${className}`}
    >
      « {children} »
    </p>
  );
}
