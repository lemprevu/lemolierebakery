import { z } from "zod";

export const REQUEST_TYPES = [
  "CUSTOM_CAKE",
  "EVENT",
  "PASTRY_SELECTION",
  "SAVORY_PREPARATION",
  "OTHER",
] as const;

export const requestTypeLabels: Record<(typeof REQUEST_TYPES)[number], string> = {
  CUSTOM_CAKE: "Custom Cake",
  EVENT: "Event",
  PASTRY_SELECTION: "Pastry Selection",
  SAVORY_PREPARATION: "Savory Preparation",
  OTHER: "Other",
};

export const aboutYouSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required"),
  lastName: z.string().trim().min(1, "Last name is required"),
  phone: z.string().trim().min(7, "A valid phone number is required"),
  email: z.email("A valid email address is required"),
  preferredContact: z.enum(["PHONE", "EMAIL"]),
});

export const yourRequestSchema = z.object({
  requestType: z.enum(REQUEST_TYPES),
  desiredDate: z.string().trim().optional().or(z.literal("")),
  pickupTime: z.string().trim().optional().or(z.literal("")),
  occasion: z.string().trim().optional().or(z.literal("")),
  guestCount: z.number().int().positive().optional(),
});

export const tellUsMoreSchema = z.object({
  message: z.string().trim().min(10, "Tell us a little more about what you imagine"),
  cakeFlavor: z.string().trim().optional().or(z.literal("")),
  cakeServings: z.string().trim().optional().or(z.literal("")),
  cakeMessage: z.string().trim().optional().or(z.literal("")),
  cakeColorPreferences: z.string().trim().optional().or(z.literal("")),
  additionalDetails: z.string().trim().optional().or(z.literal("")),
});

export const reviewSchema = z.object({
  acknowledged: z.literal(true, {
    error: "Please confirm you understand before sending your request",
  }),
});

export const requestFormSchema = aboutYouSchema
  .extend(yourRequestSchema.shape)
  .extend(tellUsMoreSchema.shape)
  .extend(reviewSchema.shape);

export type RequestFormValues = z.infer<typeof requestFormSchema>;

export const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
export const MAX_IMAGE_SIZE_BYTES = 8 * 1024 * 1024; // 8MB
export const MAX_IMAGES = 6;
