"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

function refresh(id: string) {
  revalidatePath("/admin");
  revalidatePath("/admin/requests");
  revalidatePath(`/admin/requests/${id}`);
}

export async function markReviewed(id: string) {
  await requireAdmin();
  await prisma.request.update({ where: { id }, data: { status: "REVIEWED" } });
  refresh(id);
}

export async function addToCallList(id: string) {
  await requireAdmin();
  await prisma.request.update({ where: { id }, data: { status: "TO_CALL" } });
  refresh(id);
}

export async function markContacted(id: string) {
  await requireAdmin();
  await prisma.request.update({ where: { id }, data: { status: "CONTACTED" } });
  refresh(id);
}

export async function markWaitingForCustomer(id: string) {
  await requireAdmin();
  await prisma.request.update({ where: { id }, data: { status: "WAITING_FOR_CUSTOMER" } });
  refresh(id);
}

export async function confirmRequest(id: string) {
  await requireAdmin();
  await prisma.request.update({ where: { id }, data: { status: "CONFIRMED" } });
  refresh(id);
}

export async function markInPreparation(id: string) {
  await requireAdmin();
  await prisma.request.update({ where: { id }, data: { status: "IN_PREPARATION" } });
  refresh(id);
}

export async function markReady(id: string) {
  await requireAdmin();
  await prisma.request.update({ where: { id }, data: { status: "READY" } });
  refresh(id);
}

export async function completeRequest(id: string) {
  await requireAdmin();
  await prisma.request.update({ where: { id }, data: { status: "COMPLETED" } });
  refresh(id);
}

export async function cancelRequest(id: string) {
  await requireAdmin();
  await prisma.request.update({ where: { id }, data: { status: "CANCELLED" } });
  refresh(id);
}

export async function addCallNote(id: string, note: string) {
  const session = await requireAdmin();
  const trimmed = note.trim();
  if (!trimmed) return;
  await prisma.requestNote.create({
    data: { requestId: id, adminId: session.adminId, note: trimmed },
  });
  refresh(id);
}

export async function markDepositReceived(
  id: string,
  data: { amount: number; method: "CASH" | "CARD_IN_STORE" | "OTHER"; date: string; note?: string }
) {
  const session = await requireAdmin();
  await prisma.request.update({
    where: { id },
    data: {
      depositReceived: true,
      depositReceivedAmount: data.amount,
      paymentMethod: data.method,
      depositReceivedDate: new Date(data.date),
      status: "DEPOSIT_PENDING",
    },
  });
  if (data.note?.trim()) {
    await prisma.requestNote.create({
      data: {
        requestId: id,
        adminId: session.adminId,
        note: `Deposit received: $${data.amount.toFixed(2)} (${data.method}). ${data.note.trim()}`,
      },
    });
  }
  refresh(id);
}

export async function updateFollowUp(
  id: string,
  data: {
    agreedPrice?: number | null;
    depositRequested?: number | null;
    confirmedPickupTime?: string | null;
    internalNotes?: string | null;
  }
) {
  await requireAdmin();
  await prisma.request.update({
    where: { id },
    data: {
      agreedPrice: data.agreedPrice ?? null,
      depositRequested: data.depositRequested ?? null,
      confirmedPickupTime: data.confirmedPickupTime || null,
      internalNotes: data.internalNotes || null,
    },
  });
  refresh(id);
}
