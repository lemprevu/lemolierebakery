import { statusBadgeClass, statusLabels, type RequestStatusValue } from "@/lib/admin/status";

export default function StatusBadge({ status }: { status: RequestStatusValue }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 font-sans text-xs font-medium uppercase tracking-[0.06em] ${statusBadgeClass[status]}`}
    >
      {statusLabels[status]}
    </span>
  );
}
