"use client";

export default function ConfirmDialog({
  title,
  description,
  confirmLabel,
  onConfirm,
  onCancel,
  busy,
}: {
  title: string;
  description: string;
  confirmLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
  busy?: boolean;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-noir/50 px-6">
      <div className="w-full max-w-sm rounded-sm bg-porcelaine p-6">
        <h3 className="font-serif text-xl text-noir">{title}</h3>
        <p className="mt-2 font-sans text-sm text-noir/60">{description}</p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-sm px-4 py-2 font-sans text-sm text-noir/60 hover:text-noir"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={busy}
            className="rounded-sm bg-noir px-4 py-2 font-sans text-sm text-ivoire hover:bg-orange disabled:opacity-50"
          >
            {busy ? "Please wait..." : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
