"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import StatusBadge from "./StatusBadge";
import ConfirmDialog from "./ConfirmDialog";
import {
  markReviewed,
  addToCallList,
  markContacted,
  markWaitingForCustomer,
  confirmRequest,
  markInPreparation,
  markReady,
  completeRequest,
  cancelRequest,
  addCallNote,
  markDepositReceived,
  updateFollowUp,
} from "@/lib/actions/admin-requests";
import { paymentMethodLabels, type RequestStatusValue } from "@/lib/admin/status";

export type NoteView = {
  id: string;
  note: string;
  createdAt: string;
  adminName: string | null;
};

export type ImageView = {
  id: string;
  url: string;
  originalFilename: string;
};

export type RequestDetail = {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  preferredContact: "PHONE" | "EMAIL";
  requestType: string;
  requestTypeLabel: string;
  desiredDate: string | null;
  pickupTime: string | null;
  occasion: string | null;
  guestCount: number | null;
  message: string;
  cakeFlavor: string | null;
  cakeServings: string | null;
  cakeMessage: string | null;
  cakeColorPreferences: string | null;
  additionalDetails: string | null;
  status: RequestStatusValue;
  agreedPrice: number | null;
  depositRequested: number | null;
  depositReceived: boolean;
  depositReceivedAmount: number | null;
  depositReceivedDate: string | null;
  paymentMethod: string | null;
  confirmedPickupTime: string | null;
  internalNotes: string | null;
  createdAt: string;
  images: ImageView[];
  notes: NoteView[];
};

type PendingAction = {
  title: string;
  description: string;
  confirmLabel: string;
  run: () => Promise<void>;
} | null;

export default function RequestWorkspace({ request }: { request: RequestDetail }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [pendingAction, setPendingAction] = useState<PendingAction>(null);
  const [actionBusy, setActionBusy] = useState(false);

  const [noteText, setNoteText] = useState("");
  const [depositOpen, setDepositOpen] = useState(false);
  const [depositAmount, setDepositAmount] = useState(
    request.depositRequested?.toString() ?? ""
  );
  const [depositMethod, setDepositMethod] = useState<"CASH" | "CARD_IN_STORE" | "OTHER">("CARD_IN_STORE");
  const [depositDate, setDepositDate] = useState(new Date().toISOString().slice(0, 10));
  const [depositNote, setDepositNote] = useState("");

  const [agreedPrice, setAgreedPrice] = useState(request.agreedPrice?.toString() ?? "");
  const [depositRequested, setDepositRequested] = useState(
    request.depositRequested?.toString() ?? ""
  );
  const [confirmedPickupTime, setConfirmedPickupTime] = useState(
    request.confirmedPickupTime ?? ""
  );
  const [internalNotes, setInternalNotes] = useState(request.internalNotes ?? "");
  const [followUpSaved, setFollowUpSaved] = useState(false);

  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);

  const run = (fn: () => Promise<void>) => {
    startTransition(async () => {
      await fn();
      router.refresh();
    });
  };

  const remainingBalance =
    request.agreedPrice != null
      ? request.agreedPrice - (request.depositReceivedAmount ?? 0)
      : null;

  const submitNote = () => {
    if (!noteText.trim()) return;
    run(async () => {
      await addCallNote(request.id, noteText);
      setNoteText("");
    });
  };

  const submitDeposit = () => {
    const amount = Number(depositAmount);
    if (!Number.isFinite(amount) || amount <= 0) return;
    run(async () => {
      await markDepositReceived(request.id, {
        amount,
        method: depositMethod,
        date: depositDate,
        note: depositNote,
      });
      setDepositOpen(false);
      setDepositNote("");
    });
  };

  const submitFollowUp = () => {
    run(async () => {
      await updateFollowUp(request.id, {
        agreedPrice: agreedPrice ? Number(agreedPrice) : null,
        depositRequested: depositRequested ? Number(depositRequested) : null,
        confirmedPickupTime: confirmedPickupTime || null,
        internalNotes: internalNotes || null,
      });
      setFollowUpSaved(true);
      setTimeout(() => setFollowUpSaved(false), 2000);
    });
  };

  const confirmAndRun = (action: NonNullable<PendingAction>) => {
    setActionBusy(true);
    action.run().finally(() => {
      setActionBusy(false);
      setPendingAction(null);
      router.refresh();
    });
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="font-sans text-xs uppercase tracking-[0.1em] text-noir/40">
            Request #{request.id.slice(-8)}
          </p>
          <h1 className="mt-1 font-serif text-3xl text-noir">
            {request.firstName} {request.lastName}
          </h1>
        </div>
        <StatusBadge status={request.status} />
      </div>

      {/* Quick actions */}
      <div className="flex flex-wrap gap-2 rounded-sm border border-noir/10 bg-porcelaine p-4">
        <a
          href={`tel:${request.phone}`}
          className="rounded-sm bg-noir px-4 py-2 font-sans text-sm text-ivoire hover:bg-orange"
        >
          Call Customer
        </a>
        <a
          href={`mailto:${request.email}`}
          className="rounded-sm border border-noir/20 px-4 py-2 font-sans text-sm text-noir hover:border-noir"
        >
          Send Email
        </a>

        {request.status === "NEW_REQUEST" && (
          <button disabled={isPending} onClick={() => run(() => markReviewed(request.id))} className="quickbtn">
            Mark as Reviewed
          </button>
        )}
        {["NEW_REQUEST", "REVIEWED"].includes(request.status) && (
          <button disabled={isPending} onClick={() => run(() => addToCallList(request.id))} className="quickbtn">
            Add to Call List
          </button>
        )}
        {request.status === "TO_CALL" && (
          <button disabled={isPending} onClick={() => run(() => markContacted(request.id))} className="quickbtn">
            Mark as Contacted
          </button>
        )}
        {["CONTACTED", "REVIEWED"].includes(request.status) && (
          <button disabled={isPending} onClick={() => run(() => markWaitingForCustomer(request.id))} className="quickbtn">
            Waiting for Customer
          </button>
        )}
        <button disabled={isPending} onClick={() => setDepositOpen(true)} className="quickbtn">
          Mark Deposit as Received
        </button>
        {!["CONFIRMED", "IN_PREPARATION", "READY", "COMPLETED", "CANCELLED"].includes(request.status) && (
          <button
            disabled={isPending}
            onClick={() =>
              setPendingAction({
                title: "Confirm this request?",
                description: "This request will be added to the confirmed order schedule.",
                confirmLabel: "Confirm Request",
                run: () => confirmRequest(request.id),
              })
            }
            className="quickbtn-primary"
          >
            Confirm Request
          </button>
        )}
        {request.status === "CONFIRMED" && (
          <button disabled={isPending} onClick={() => run(() => markInPreparation(request.id))} className="quickbtn">
            Mark as In Preparation
          </button>
        )}
        {request.status === "IN_PREPARATION" && (
          <button disabled={isPending} onClick={() => run(() => markReady(request.id))} className="quickbtn">
            Mark as Ready
          </button>
        )}
        {request.status === "READY" && (
          <button disabled={isPending} onClick={() => run(() => completeRequest(request.id))} className="quickbtn">
            Complete Request
          </button>
        )}
        {!["COMPLETED", "CANCELLED"].includes(request.status) && (
          <button
            disabled={isPending}
            onClick={() =>
              setPendingAction({
                title: "Cancel this request?",
                description: "The request will be marked as cancelled. This can be noted but not undone automatically.",
                confirmLabel: "Cancel Request",
                run: () => cancelRequest(request.id),
              })
            }
            className="quickbtn-danger"
          >
            Cancel Request
          </button>
        )}
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Left: details */}
        <div className="space-y-6 lg:col-span-2">
          <section className="rounded-sm border border-noir/10 bg-porcelaine p-6">
            <h2 className="font-serif text-lg text-noir">Request Details</h2>
            <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 font-sans text-sm">
              <Field label="Phone number" value={request.phone} />
              <Field label="Email address" value={request.email} />
              <Field
                label="Preferred contact"
                value={request.preferredContact === "PHONE" ? "Phone" : "Email"}
              />
              <Field label="Request type" value={request.requestTypeLabel} />
              <Field
                label="Requested date"
                value={
                  request.desiredDate
                    ? new Date(request.desiredDate).toLocaleDateString("en-US")
                    : "—"
                }
              />
              <Field label="Pickup time" value={request.pickupTime ?? "—"} />
              <Field label="Number of guests" value={request.guestCount?.toString() ?? "—"} />
              <Field label="Occasion" value={request.occasion ?? "—"} />
            </dl>
            <div className="mt-4">
              <p className="font-sans text-xs uppercase tracking-[0.1em] text-noir/40">Description</p>
              <p className="mt-1 whitespace-pre-wrap font-sans text-sm text-noir/80">{request.message}</p>
            </div>
            {(request.cakeFlavor || request.cakeMessage || request.cakeColorPreferences || request.additionalDetails) && (
              <div className="mt-4 border-t border-noir/10 pt-4">
                <p className="font-sans text-xs uppercase tracking-[0.1em] text-noir/40">Custom Cake Details</p>
                <dl className="mt-2 grid grid-cols-2 gap-x-6 gap-y-2 font-sans text-sm">
                  <Field label="Cake flavor" value={request.cakeFlavor ?? "—"} />
                  <Field label="Approximate servings" value={request.cakeServings ?? "—"} />
                  <Field label="Cake message" value={request.cakeMessage ?? "—"} />
                  <Field label="Color preferences" value={request.cakeColorPreferences ?? "—"} />
                </dl>
                {request.additionalDetails && (
                  <p className="mt-2 whitespace-pre-wrap font-sans text-sm text-noir/80">
                    {request.additionalDetails}
                  </p>
                )}
              </div>
            )}
          </section>

          {request.images.length > 0 && (
            <section className="rounded-sm border border-noir/10 bg-porcelaine p-6">
              <h2 className="font-serif text-lg text-noir">Inspiration Photographs</h2>
              <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4">
                {request.images.map((img) => (
                  <button
                    key={img.id}
                    type="button"
                    onClick={() => setLightboxUrl(img.url)}
                    className="aspect-square overflow-hidden rounded-sm border border-noir/10"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img.url} alt={img.originalFilename} className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </section>
          )}

          <section className="rounded-sm border border-noir/10 bg-porcelaine p-6">
            <h2 className="font-serif text-lg text-noir">Call Notes</h2>
            <div className="mt-4 space-y-4">
              {request.notes.length === 0 && (
                <p className="font-sans text-sm text-noir/50">No notes yet.</p>
              )}
              {request.notes.map((n) => (
                <div key={n.id} className="border-l-2 border-orange/40 pl-4">
                  <p className="font-sans text-xs text-noir/40">
                    {new Date(n.createdAt).toLocaleString("en-US", {
                      month: "short",
                      day: "numeric",
                      hour: "numeric",
                      minute: "2-digit",
                    })}
                    {n.adminName ? ` · ${n.adminName}` : ""}
                  </p>
                  <p className="mt-1 font-sans text-sm text-noir/80">{n.note}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 flex flex-col gap-2">
              <textarea
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                rows={3}
                placeholder="Called customer. Discussed details..."
                className="w-full rounded-sm border border-noir/20 bg-ivoire px-3 py-2 font-sans text-sm focus:border-orange focus:outline-none"
              />
              <button
                type="button"
                onClick={submitNote}
                disabled={isPending || !noteText.trim()}
                className="self-start rounded-sm bg-noir px-4 py-2 font-sans text-sm text-ivoire hover:bg-orange disabled:opacity-50"
              >
                Add Call Note
              </button>
            </div>
          </section>
        </div>

        {/* Right: internal follow-up */}
        <div className="space-y-6">
          <section className="rounded-sm border border-noir/10 bg-porcelaine p-6">
            <h2 className="font-serif text-lg text-noir">Internal Follow-Up</h2>
            <p className="mt-1 font-sans text-xs text-noir/40">
              Administrative only. No payment is processed on the site.
            </p>
            <div className="mt-4 space-y-3">
              <LabeledInput label="Agreed price ($)" value={agreedPrice} onChange={setAgreedPrice} type="number" />
              <LabeledInput
                label="Deposit requested ($)"
                value={depositRequested}
                onChange={setDepositRequested}
                type="number"
              />
              <LabeledInput
                label="Confirmed pickup time"
                value={confirmedPickupTime}
                onChange={setConfirmedPickupTime}
              />
              <div>
                <label className="block font-sans text-xs uppercase tracking-[0.08em] text-noir/50">
                  Internal notes
                </label>
                <textarea
                  value={internalNotes}
                  onChange={(e) => setInternalNotes(e.target.value)}
                  rows={3}
                  className="mt-1 w-full rounded-sm border border-noir/20 bg-ivoire px-3 py-2 font-sans text-sm focus:border-orange focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={submitFollowUp}
                disabled={isPending}
                className="w-full rounded-sm bg-noir px-4 py-2 font-sans text-sm text-ivoire hover:bg-orange disabled:opacity-50"
              >
                {followUpSaved ? "Saved" : "Save Follow-Up"}
              </button>
            </div>

            <div className="mt-5 space-y-2 border-t border-noir/10 pt-4 font-sans text-sm">
              <div className="flex justify-between">
                <span className="text-noir/50">Deposit received</span>
                <span className="text-noir">{request.depositReceived ? "Yes" : "No"}</span>
              </div>
              {request.depositReceivedAmount != null && (
                <div className="flex justify-between">
                  <span className="text-noir/50">Amount received</span>
                  <span className="text-noir">${request.depositReceivedAmount.toFixed(2)}</span>
                </div>
              )}
              {request.paymentMethod && (
                <div className="flex justify-between">
                  <span className="text-noir/50">Payment method</span>
                  <span className="text-noir">
                    {paymentMethodLabels[request.paymentMethod] ?? request.paymentMethod}
                  </span>
                </div>
              )}
              {remainingBalance != null && (
                <div className="flex justify-between border-t border-noir/10 pt-2 font-medium">
                  <span className="text-noir/70">Remaining balance</span>
                  <span className="text-noir">${remainingBalance.toFixed(2)}</span>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>

      {depositOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-noir/50 px-6">
          <div className="w-full max-w-sm rounded-sm bg-porcelaine p-6">
            <h3 className="font-serif text-xl text-noir">Mark Deposit as Received</h3>
            <div className="mt-4 space-y-3">
              <LabeledInput label="Amount received ($)" value={depositAmount} onChange={setDepositAmount} type="number" />
              <div>
                <label className="block font-sans text-xs uppercase tracking-[0.08em] text-noir/50">
                  Payment method
                </label>
                <select
                  value={depositMethod}
                  onChange={(e) => setDepositMethod(e.target.value as typeof depositMethod)}
                  className="mt-1 w-full rounded-sm border border-noir/20 bg-ivoire px-3 py-2 font-sans text-sm focus:border-orange focus:outline-none"
                >
                  <option value="CASH">Cash</option>
                  <option value="CARD_IN_STORE">Card in store</option>
                  <option value="OTHER">Other</option>
                </select>
              </div>
              <LabeledInput label="Date received" value={depositDate} onChange={setDepositDate} type="date" />
              <div>
                <label className="block font-sans text-xs uppercase tracking-[0.08em] text-noir/50">
                  Internal note (optional)
                </label>
                <textarea
                  value={depositNote}
                  onChange={(e) => setDepositNote(e.target.value)}
                  rows={2}
                  className="mt-1 w-full rounded-sm border border-noir/20 bg-ivoire px-3 py-2 font-sans text-sm focus:border-orange focus:outline-none"
                />
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDepositOpen(false)}
                className="rounded-sm px-4 py-2 font-sans text-sm text-noir/60 hover:text-noir"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={submitDeposit}
                disabled={isPending}
                className="rounded-sm bg-noir px-4 py-2 font-sans text-sm text-ivoire hover:bg-orange disabled:opacity-50"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {pendingAction && (
        <ConfirmDialog
          title={pendingAction.title}
          description={pendingAction.description}
          confirmLabel={pendingAction.confirmLabel}
          busy={actionBusy}
          onCancel={() => setPendingAction(null)}
          onConfirm={() => confirmAndRun(pendingAction)}
        />
      )}

      {lightboxUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-noir/90 p-6"
          onClick={() => setLightboxUrl(null)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={lightboxUrl} alt="" className="max-h-full max-w-full object-contain" />
        </div>
      )}
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-sans text-xs uppercase tracking-[0.08em] text-noir/40">{label}</dt>
      <dd className="mt-0.5 text-noir/80">{value}</dd>
    </div>
  );
}

function LabeledInput({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <div>
      <label className="block font-sans text-xs uppercase tracking-[0.08em] text-noir/50">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-sm border border-noir/20 bg-ivoire px-3 py-2 font-sans text-sm focus:border-orange focus:outline-none"
      />
    </div>
  );
}
