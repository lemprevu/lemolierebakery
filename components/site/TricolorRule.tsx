export default function TricolorRule({ className = "" }: { className?: string }) {
  return (
    <div className={`flex h-[3px] w-full max-w-24 overflow-hidden rounded-full ${className}`} aria-hidden="true">
      <div className="flex-1 bg-bleu-fr" />
      <div className="flex-1 bg-porcelaine" />
      <div className="flex-1 bg-rouge-fr" />
    </div>
  );
}
