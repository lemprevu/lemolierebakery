import nodemailer from "nodemailer";

const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM } = process.env;

const configured = Boolean(SMTP_HOST && SMTP_USER && SMTP_PASS);

const transporter = configured
  ? nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT ?? 587),
      secure: Number(SMTP_PORT ?? 587) === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    })
  : null;

export async function sendRequestReceivedEmail(to: string, firstName: string) {
  const subject = "A little note from Le Molière";
  const text = `Bonjour ${firstName},

Thank you for contacting Le Molière.
We have received your request and our team will review it carefully.
We will contact you directly to discuss the details.

« Les belles créations commencent souvent par quelques mots. »

Le Molière French Café & Bakery`;

  if (!transporter) {
    console.log(`[email:not-configured] Would send to ${to}:\n${subject}\n\n${text}`);
    return;
  }

  await transporter.sendMail({
    from: MAIL_FROM ?? "Le Molière <no-reply@lemolierefrenchcafe.com>",
    to,
    subject,
    text,
  });
}
