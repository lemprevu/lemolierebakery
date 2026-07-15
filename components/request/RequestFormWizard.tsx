"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  requestFormSchema,
  requestTypeLabels,
  REQUEST_TYPES,
  ACCEPTED_IMAGE_TYPES,
  MAX_IMAGE_SIZE_BYTES,
  MAX_IMAGES,
  type RequestFormValues,
} from "@/lib/validation/request";
import { FormField, inputClass } from "./FormField";
import PhraseFrench from "@/components/site/PhraseFrench";

const STEP_TITLES = [
  "About You",
  "Your Request",
  "Tell Us More",
  "Inspiration",
  "Review",
];

const STEP_FIELDS: (keyof RequestFormValues)[][] = [
  ["firstName", "lastName", "phone", "email", "preferredContact"],
  ["requestType", "desiredDate", "pickupTime", "occasion", "guestCount"],
  ["message", "cakeFlavor", "cakeServings", "cakeMessage", "cakeColorPreferences", "additionalDetails"],
  [],
  ["acknowledged"],
];

type ImageEntry = { file: File; previewUrl: string };

export default function RequestFormWizard() {
  const [step, setStep] = useState(0);
  const [images, setImages] = useState<ImageEntry[]>([]);
  const [imageError, setImageError] = useState<string | null>(null);
  const [submitState, setSubmitState] = useState<"idle" | "submitting" | "error" | "done">(
    "idle"
  );
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    formState: { errors },
  } = useForm<RequestFormValues>({
    resolver: zodResolver(requestFormSchema),
    defaultValues: {
      preferredContact: "PHONE",
      requestType: "CUSTOM_CAKE",
      acknowledged: false as unknown as true,
    },
  });

  const values = watch();
  const isCustomCake = values.requestType === "CUSTOM_CAKE";

  const goNext = async () => {
    const fields = STEP_FIELDS[step];
    const valid = fields.length === 0 ? true : await trigger(fields);
    if (valid) setStep((s) => Math.min(s + 1, STEP_TITLES.length - 1));
  };

  const goBack = () => setStep((s) => Math.max(s - 1, 0));

  const handleAddImages = (fileList: FileList | null) => {
    if (!fileList) return;
    setImageError(null);
    const incoming = Array.from(fileList);
    const combined = [...images.map((i) => i.file), ...incoming];

    if (combined.length > MAX_IMAGES) {
      setImageError(`Please attach at most ${MAX_IMAGES} photographs.`);
      return;
    }
    for (const file of incoming) {
      if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
        setImageError(`${file.name} is not a supported image format (JPG, PNG or WEBP only).`);
        return;
      }
      if (file.size > MAX_IMAGE_SIZE_BYTES) {
        setImageError(`${file.name} is too large (8MB max per photo).`);
        return;
      }
    }
    setImages((prev) => [
      ...prev,
      ...incoming.map((file) => ({ file, previewUrl: URL.createObjectURL(file) })),
    ]);
  };

  const removeImage = (index: number) => {
    setImages((prev) => {
      const next = [...prev];
      const [removed] = next.splice(index, 1);
      if (removed) URL.revokeObjectURL(removed.previewUrl);
      return next;
    });
  };

  const onSubmit = async (data: RequestFormValues) => {
    setSubmitState("submitting");
    setSubmitError(null);
    try {
      const formData = new FormData();
      Object.entries(data).forEach(([key, value]) => {
        if (value === undefined || value === null) return;
        formData.append(key, String(value));
      });
      images.forEach((img) => formData.append("images", img.file));

      const res = await fetch("/api/requests", { method: "POST", body: formData });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error ?? "Something went wrong. Please try again.");
      }
      setSubmitState("done");
    } catch (err) {
      setSubmitState("error");
      setSubmitError(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  const guestLabel = useMemo(() => {
    const n = Number(values.guestCount);
    return Number.isFinite(n) && n > 0 ? `${n} guests` : null;
  }, [values.guestCount]);

  if (submitState === "done") {
    return (
      <div className="mx-auto max-w-xl py-24 text-center">
        <h2 className="font-serif text-4xl">Merci.</h2>
        <p className="mt-4 font-sans text-lg text-noir/70">
          Your request has found its way to our Maison. Our team will
          carefully review it and contact you directly.
        </p>
        <PhraseFrench className="mt-6 justify-center">
          Les belles créations demandent parfois quelques mots avant le
          premier geste.
        </PhraseFrench>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        setAttemptedSubmit(true);
        return handleSubmit(onSubmit)(e);
      }}
      className="mx-auto max-w-2xl"
    >
      {/* Step indicator */}
      <div className="mb-10 flex items-center gap-2">
        {STEP_TITLES.map((title, i) => (
          <div key={title} className="flex flex-1 flex-col gap-2">
            <div
              className={`h-[2px] w-full ${i <= step ? "bg-orange" : "bg-noir/15"}`}
            />
            <span
              className={`hidden font-sans text-[0.65rem] uppercase tracking-[0.1em] sm:block ${
                i === step ? "text-noir" : "text-noir/35"
              }`}
            >
              {title}
            </span>
          </div>
        ))}
      </div>

      {/* Step 1 — About You */}
      {step === 0 && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <FormField label="First name" htmlFor="firstName" error={errors.firstName?.message}>
              <input id="firstName" className={inputClass} {...register("firstName")} />
            </FormField>
            <FormField label="Last name" htmlFor="lastName" error={errors.lastName?.message}>
              <input id="lastName" className={inputClass} {...register("lastName")} />
            </FormField>
          </div>
          <FormField label="Phone number" htmlFor="phone" error={errors.phone?.message}>
            <input id="phone" type="tel" className={inputClass} {...register("phone")} />
          </FormField>
          <FormField label="Email address" htmlFor="email" error={errors.email?.message}>
            <input id="email" type="email" className={inputClass} {...register("email")} />
          </FormField>
          <FormField label="Preferred contact method" htmlFor="preferredContact">
            <div className="flex gap-4">
              {(["PHONE", "EMAIL"] as const).map((option) => (
                <label
                  key={option}
                  className="flex items-center gap-2 font-sans text-sm text-noir/80"
                >
                  <input type="radio" value={option} {...register("preferredContact")} />
                  {option === "PHONE" ? "Phone" : "Email"}
                </label>
              ))}
            </div>
          </FormField>
        </div>
      )}

      {/* Step 2 — Your Request */}
      {step === 1 && (
        <div className="space-y-5">
          <FormField label="Type of request" htmlFor="requestType">
            <select id="requestType" className={inputClass} {...register("requestType")}>
              {REQUEST_TYPES.map((type) => (
                <option key={type} value={type}>
                  {requestTypeLabels[type]}
                </option>
              ))}
            </select>
          </FormField>
          <div className="grid grid-cols-2 gap-4">
            <FormField label="Desired date" htmlFor="desiredDate">
              <input id="desiredDate" type="date" className={inputClass} {...register("desiredDate")} />
            </FormField>
            <FormField label="Desired pickup time (if known)" htmlFor="pickupTime">
              <input id="pickupTime" type="time" className={inputClass} {...register("pickupTime")} />
            </FormField>
          </div>
          <FormField label="Type of occasion" htmlFor="occasion">
            <input id="occasion" className={inputClass} placeholder="Birthday, brunch, celebration..." {...register("occasion")} />
          </FormField>
          <FormField label="Estimated number of guests" htmlFor="guestCount">
            <input
              id="guestCount"
              type="number"
              min={1}
              className={inputClass}
              {...register("guestCount", {
                setValueAs: (v) => (v === "" || v === null || Number.isNaN(Number(v)) ? undefined : Number(v)),
              })}
            />
          </FormField>
        </div>
      )}

      {/* Step 3 — Tell Us More */}
      {step === 2 && (
        <div className="space-y-5">
          <FormField label="Tell us what you imagine" htmlFor="message" error={errors.message?.message}>
            <textarea
              id="message"
              rows={5}
              className={inputClass}
              placeholder="Tell us what you imagine..."
              {...register("message")}
            />
          </FormField>

          {isCustomCake && (
            <div className="space-y-5 rounded-sm border border-orange/30 bg-orange-soft/10 p-5">
              <p className="font-sans text-xs uppercase tracking-[0.15em] text-orange">
                Custom Cake Details
              </p>
              <div className="grid grid-cols-2 gap-4">
                <FormField label="Desired flavor" htmlFor="cakeFlavor">
                  <input id="cakeFlavor" className={inputClass} {...register("cakeFlavor")} />
                </FormField>
                <FormField label="Approximate servings" htmlFor="cakeServings">
                  <input id="cakeServings" className={inputClass} {...register("cakeServings")} />
                </FormField>
              </div>
              <FormField label="Cake message" htmlFor="cakeMessage">
                <input id="cakeMessage" className={inputClass} placeholder="Happy Birthday..." {...register("cakeMessage")} />
              </FormField>
              <FormField label="Color preferences" htmlFor="cakeColorPreferences">
                <input id="cakeColorPreferences" className={inputClass} {...register("cakeColorPreferences")} />
              </FormField>
              <FormField label="Additional details" htmlFor="additionalDetails">
                <textarea id="additionalDetails" rows={3} className={inputClass} {...register("additionalDetails")} />
              </FormField>
            </div>
          )}
        </div>
      )}

      {/* Step 4 — Inspiration */}
      {step === 3 && (
        <div className="space-y-5">
          <p className="font-sans text-base text-noir/70">
            A photograph sometimes says what words cannot.
          </p>
          <PhraseFrench>Montrez-nous ce que vous imaginez.</PhraseFrench>

          <label
            htmlFor="images"
            className="flex cursor-pointer flex-col items-center justify-center rounded-sm border border-dashed border-noir/30 bg-porcelaine px-6 py-10 text-center transition-colors hover:border-orange"
          >
            <span className="font-sans text-sm text-noir/70">
              Tap to add photographs (JPG, PNG, WEBP)
            </span>
            <input
              id="images"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              className="hidden"
              onChange={(e) => handleAddImages(e.target.files)}
            />
          </label>
          {imageError && <p className="font-sans text-xs text-rouge-fr">{imageError}</p>}

          {images.length > 0 && (
            <div className="grid grid-cols-3 gap-3">
              {images.map((img, i) => (
                <div key={img.previewUrl} className="group relative aspect-square overflow-hidden rounded-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img.previewUrl} alt="" className="h-full w-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeImage(i)}
                    className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-noir/70 text-ivoire"
                    aria-label="Remove photo"
                  >
                    &times;
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Step 5 — Review */}
      {step === 4 && (
        <div className="space-y-6">
          <div className="space-y-3 rounded-sm border border-noir/15 bg-porcelaine p-6 font-sans text-sm text-noir/80">
            <p>
              <strong>{values.firstName} {values.lastName}</strong> · {values.phone} · {values.email}
            </p>
            <p>{requestTypeLabels[values.requestType]}{values.desiredDate ? ` · ${values.desiredDate}` : ""}{guestLabel ? ` · ${guestLabel}` : ""}</p>
            {values.occasion && <p>Occasion: {values.occasion}</p>}
            <p className="whitespace-pre-wrap">{values.message}</p>
            {isCustomCake && (values.cakeFlavor || values.cakeMessage) && (
              <p>
                {values.cakeFlavor && `Flavor: ${values.cakeFlavor}. `}
                {values.cakeMessage && `Message: "${values.cakeMessage}". `}
                {values.cakeColorPreferences && `Colors: ${values.cakeColorPreferences}.`}
              </p>
            )}
            <p>{images.length} photograph{images.length === 1 ? "" : "s"} attached</p>
          </div>

          <label className="flex items-start gap-3 font-sans text-sm text-noir/70">
            <input type="checkbox" className="mt-1" {...register("acknowledged")} />
            <span>
              I understand that submitting this form does not confirm my
              order. The Le Molière team will review my request and contact
              me directly.
            </span>
          </label>
          {attemptedSubmit && errors.acknowledged && (
            <p className="font-sans text-xs text-rouge-fr">{errors.acknowledged.message}</p>
          )}

          {submitState === "error" && (
            <p className="font-sans text-sm text-rouge-fr">{submitError}</p>
          )}
        </div>
      )}

      {/* Navigation */}
      <div className="mt-10 flex justify-between">
        {step > 0 ? (
          <button
            type="button"
            onClick={goBack}
            className="font-sans text-sm uppercase tracking-[0.12em] text-noir/60 hover:text-noir"
          >
            Back
          </button>
        ) : (
          <span />
        )}

        {step < STEP_TITLES.length - 1 ? (
          <button
            type="button"
            onClick={goNext}
            className="rounded-sm bg-noir px-7 py-3.5 font-sans text-sm uppercase tracking-[0.15em] text-ivoire transition-colors hover:bg-orange"
          >
            Continue
          </button>
        ) : (
          <button
            type="submit"
            disabled={submitState === "submitting"}
            className="rounded-sm bg-orange px-7 py-3.5 font-sans text-sm uppercase tracking-[0.15em] text-ivoire transition-colors hover:bg-noir disabled:opacity-50"
          >
            {submitState === "submitting" ? "Sending..." : "Send my request"}
          </button>
        )}
      </div>
    </form>
  );
}
