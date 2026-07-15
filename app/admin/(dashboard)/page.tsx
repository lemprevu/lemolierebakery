import Link from "next/link";
import { prisma } from "@/lib/db";
import StatusBadge from "@/components/admin/StatusBadge";
import { requestTypeLabels } from "@/lib/validation/request";

const BUCKETS = [
  { status: "NEW_REQUEST" as const, label: "New Requests" },
  { status: "TO_CALL" as const, label: "To Call" },
  { status: "WAITING_FOR_CUSTOMER" as const, label: "Waiting for Customer" },
  { status: "CONFIRMED" as const, label: "Confirmed" },
];

export default async function AdminDashboardPage() {
  const [counts, upcoming] = await Promise.all([
    Promise.all(
      BUCKETS.map((b) => prisma.request.count({ where: { status: b.status } }))
    ),
    prisma.request.findMany({
      where: {
        status: { in: ["CONFIRMED", "DEPOSIT_PENDING", "IN_PREPARATION", "READY"] },
      },
      orderBy: [{ desiredDate: "asc" }],
      take: 10,
    }),
  ]);

  return (
    <div className="space-y-12">
      <div>
        <h1 className="font-serif text-3xl text-noir">Dashboard</h1>
        <p className="mt-1 font-sans text-sm text-noir/50">
          A quick read on what needs attention this morning.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {BUCKETS.map((bucket, i) => (
          <Link
            key={bucket.status}
            href={`/admin/requests?status=${bucket.status}`}
            className="rounded-sm border border-noir/10 bg-porcelaine p-6 transition-colors hover:border-orange"
          >
            <p className="font-serif text-4xl text-noir">{counts[i]}</p>
            <p className="mt-2 font-sans text-xs uppercase tracking-[0.12em] text-noir/50">
              {bucket.label}
            </p>
          </Link>
        ))}
      </div>

      <div>
        <h2 className="font-serif text-xl text-noir">Upcoming Orders</h2>
        <div className="mt-4 divide-y divide-noir/10 rounded-sm border border-noir/10 bg-porcelaine">
          {upcoming.length === 0 && (
            <p className="p-6 font-sans text-sm text-noir/50">
              No confirmed orders on the schedule yet.
            </p>
          )}
          {upcoming.map((req) => (
            <Link
              key={req.id}
              href={`/admin/requests/${req.id}`}
              className="flex flex-col gap-3 p-5 transition-colors hover:bg-ivoire sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-sans text-xs uppercase tracking-[0.1em] text-noir/40">
                  {req.desiredDate
                    ? req.desiredDate.toLocaleDateString("en-US", {
                        weekday: "long",
                        month: "long",
                        day: "numeric",
                      })
                    : "Date to be confirmed"}
                </p>
                <p className="mt-1 font-serif text-lg text-noir">
                  {req.firstName} {req.lastName}
                </p>
                <p className="font-sans text-sm text-noir/60">
                  {requestTypeLabels[req.requestType]}
                  {req.guestCount ? ` · ${req.guestCount} guests` : ""}
                  {req.confirmedPickupTime
                    ? ` · Pickup ${req.confirmedPickupTime}`
                    : req.pickupTime
                      ? ` · Pickup ${req.pickupTime}`
                      : ""}
                </p>
              </div>
              <StatusBadge status={req.status} />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
