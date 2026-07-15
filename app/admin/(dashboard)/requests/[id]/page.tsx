import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { requestTypeLabels } from "@/lib/validation/request";
import RequestWorkspace, { type RequestDetail } from "@/components/admin/RequestWorkspace";

export default async function AdminRequestDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const request = await prisma.request.findUnique({
    where: { id },
    include: {
      images: { orderBy: { createdAt: "asc" } },
      notes: {
        orderBy: { createdAt: "asc" },
        include: { admin: { select: { name: true } } },
      },
    },
  });

  if (!request) notFound();

  const detail: RequestDetail = {
    id: request.id,
    firstName: request.firstName,
    lastName: request.lastName,
    phone: request.phone,
    email: request.email,
    preferredContact: request.preferredContact,
    requestType: request.requestType,
    requestTypeLabel: requestTypeLabels[request.requestType],
    desiredDate: request.desiredDate ? request.desiredDate.toISOString() : null,
    pickupTime: request.pickupTime,
    occasion: request.occasion,
    guestCount: request.guestCount,
    message: request.message,
    cakeFlavor: request.cakeFlavor,
    cakeServings: request.cakeServings,
    cakeMessage: request.cakeMessage,
    cakeColorPreferences: request.cakeColorPreferences,
    additionalDetails: request.additionalDetails,
    status: request.status,
    agreedPrice: request.agreedPrice,
    depositRequested: request.depositRequested,
    depositReceived: request.depositReceived,
    depositReceivedAmount: request.depositReceivedAmount,
    depositReceivedDate: request.depositReceivedDate
      ? request.depositReceivedDate.toISOString()
      : null,
    paymentMethod: request.paymentMethod,
    confirmedPickupTime: request.confirmedPickupTime,
    internalNotes: request.internalNotes,
    createdAt: request.createdAt.toISOString(),
    images: request.images.map((img) => ({
      id: img.id,
      url: img.storedFilename, // now a Vercel Blob URL
      originalFilename: img.originalFilename,
    })),
    notes: request.notes.map((n) => ({
      id: n.id,
      note: n.note,
      createdAt: n.createdAt.toISOString(),
      adminName: n.admin?.name ?? null,
    })),
  };

  return <RequestWorkspace request={detail} />;
}
