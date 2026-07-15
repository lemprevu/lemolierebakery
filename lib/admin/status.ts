export const REQUEST_STATUSES = [
  "NEW_REQUEST",
  "REVIEWED",
  "TO_CALL",
  "CONTACTED",
  "WAITING_FOR_CUSTOMER",
  "DEPOSIT_PENDING",
  "CONFIRMED",
  "IN_PREPARATION",
  "READY",
  "COMPLETED",
  "CANCELLED",
] as const;

export type RequestStatusValue = (typeof REQUEST_STATUSES)[number];

export const statusLabels: Record<RequestStatusValue, string> = {
  NEW_REQUEST: "New Request",
  REVIEWED: "Reviewed",
  TO_CALL: "To Call",
  CONTACTED: "Contacted",
  WAITING_FOR_CUSTOMER: "Waiting for Customer",
  DEPOSIT_PENDING: "Deposit Pending",
  CONFIRMED: "Confirmed",
  IN_PREPARATION: "In Preparation",
  READY: "Ready",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
};

export const paymentMethodLabels: Record<string, string> = {
  CASH: "Cash",
  CARD_IN_STORE: "Card in store",
  OTHER: "Other",
};

export const statusBadgeClass: Record<RequestStatusValue, string> = {
  NEW_REQUEST: "bg-orange/15 text-orange",
  REVIEWED: "bg-noir/10 text-noir/70",
  TO_CALL: "bg-orange/15 text-orange",
  CONTACTED: "bg-bleu-fr/10 text-bleu-fr",
  WAITING_FOR_CUSTOMER: "bg-noir/10 text-noir/70",
  DEPOSIT_PENDING: "bg-orange/15 text-orange",
  CONFIRMED: "bg-palm/30 text-noir",
  IN_PREPARATION: "bg-bleu-fr/10 text-bleu-fr",
  READY: "bg-palm/30 text-noir",
  COMPLETED: "bg-noir/10 text-noir/50",
  CANCELLED: "bg-rouge-fr/10 text-rouge-fr",
};
