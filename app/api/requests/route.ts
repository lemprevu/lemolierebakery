import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { requestFormSchema } from "@/lib/validation/request";
import { validateImageFiles, storeRequestImages } from "@/lib/uploads";
import { sendRequestReceivedEmail } from "@/lib/email";
import { isRateLimited } from "@/lib/rate-limit";

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for") ?? "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429 }
    );
  }

  const formData = await request.formData();

  const raw = {
    firstName: formData.get("firstName")?.toString() ?? "",
    lastName: formData.get("lastName")?.toString() ?? "",
    phone: formData.get("phone")?.toString() ?? "",
    email: formData.get("email")?.toString() ?? "",
    preferredContact: formData.get("preferredContact")?.toString() ?? "",
    requestType: formData.get("requestType")?.toString() ?? "",
    desiredDate: formData.get("desiredDate")?.toString() ?? "",
    pickupTime: formData.get("pickupTime")?.toString() ?? "",
    occasion: formData.get("occasion")?.toString() ?? "",
    guestCount: (() => {
      const raw = formData.get("guestCount")?.toString();
      const n = raw ? Number(raw) : NaN;
      return Number.isFinite(n) ? n : undefined;
    })(),
    message: formData.get("message")?.toString() ?? "",
    cakeFlavor: formData.get("cakeFlavor")?.toString() ?? "",
    cakeServings: formData.get("cakeServings")?.toString() ?? "",
    cakeMessage: formData.get("cakeMessage")?.toString() ?? "",
    cakeColorPreferences: formData.get("cakeColorPreferences")?.toString() ?? "",
    additionalDetails: formData.get("additionalDetails")?.toString() ?? "",
    acknowledged: formData.get("acknowledged") === "true",
  };

  const parsed = requestFormSchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid request", issues: parsed.error.issues },
      { status: 400 }
    );
  }
  const data = parsed.success ? parsed.data : null;
  if (!data) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const imageFiles = formData.getAll("images").filter((f): f is File => f instanceof File && f.size > 0);
  const imageError = validateImageFiles(imageFiles);
  if (imageError) {
    return NextResponse.json({ error: imageError }, { status: 400 });
  }

  const created = await prisma.request.create({
    data: {
      firstName: data.firstName,
      lastName: data.lastName,
      phone: data.phone,
      email: data.email,
      preferredContact: data.preferredContact,
      requestType: data.requestType,
      desiredDate: data.desiredDate ? new Date(data.desiredDate) : null,
      pickupTime: data.pickupTime || null,
      occasion: data.occasion || null,
      guestCount:
        typeof data.guestCount === "number" ? data.guestCount : null,
      message: data.message,
      cakeFlavor: data.cakeFlavor || null,
      cakeServings: data.cakeServings || null,
      cakeMessage: data.cakeMessage || null,
      cakeColorPreferences: data.cakeColorPreferences || null,
      additionalDetails: data.additionalDetails || null,
    },
  });

  if (imageFiles.length > 0) {
    const stored = await storeRequestImages(created.id, imageFiles);
    await prisma.requestImage.createMany({
      data: stored.map((s) => ({
        requestId: created.id,
        storedFilename: s.storedUrl,
        originalFilename: s.originalFilename,
      })),
    });
  }

  try {
    await sendRequestReceivedEmail(data.email, data.firstName);
  } catch (err) {
    console.error("Failed to send confirmation email", err);
  }

  return NextResponse.json({ ok: true, id: created.id });
}
