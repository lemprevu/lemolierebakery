import Link from "next/link";
import { prisma } from "@/lib/db";
import StatusBadge from "@/components/admin/StatusBadge";
import { REQUEST_STATUSES, statusLabels, type RequestStatusValue } from "@/lib/admin/status";
import { requestTypeLabels } from "@/lib/validation/request";

export default async function AdminRequestsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const activeStatus =
    status && (REQUEST_STATUSES as readonly string[]).includes(status)
      ? (status as RequestStatusValue)
      : undefined;

  const requests = await prisma.request.findMany({
    where: activeStatus ? { status: activeStatus } : undefined,
    orderBy: { createdAt: "desc" },
    take: 100,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl text-noir">Requests</h1>
        <p className="mt-1 font-sans text-sm text-noir/50">{requests.length} shown</p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Link
          href="/admin/requests"
          className={`rounded-full px-3.5 py-1.5 font-sans text-xs uppercase tracking-[0.08em] ${
            !activeStatus ? "bg-noir text-ivoire" : "bg-noir/5 text-noir/60 hover:bg-noir/10"
          }`}
        >
          All
        </Link>
        {REQUEST_STATUSES.map((s) => (
          <Link
            key={s}
            href={`/admin/requests?status=${s}`}
            className={`rounded-full px-3.5 py-1.5 font-sans text-xs uppercase tracking-[0.08em] ${
              activeStatus === s ? "bg-noir text-ivoire" : "bg-noir/5 text-noir/60 hover:bg-noir/10"
            }`}
          >
            {statusLabels[s]}
          </Link>
        ))}
      </div>

      <div className="divide-y divide-noir/10 rounded-sm border border-noir/10 bg-porcelaine">
        {requests.length === 0 && (
          <p className="p-6 font-sans text-sm text-noir/50">No requests in this view.</p>
        )}
        {requests.map((req) => (
          <Link
            key={req.id}
            href={`/admin/requests/${req.id}`}
            className="flex flex-col gap-2 p-5 transition-colors hover:bg-ivoire sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="font-serif text-lg text-noir">
                {req.firstName} {req.lastName}
              </p>
              <p className="font-sans text-sm text-noir/60">
                {requestTypeLabels[req.requestType]}
                {req.guestCount ? ` · ${req.guestCount} guests` : ""}
                {" · "}
                {req.createdAt.toLocaleDateString("en-US", { month: "short", day: "numeric" })}
              </p>
              <p className="font-sans text-sm text-noir/50">{req.phone}</p>
            </div>
            <StatusBadge status={req.status} />
          </Link>
        ))}
      </div>
    </div>
  );
}
