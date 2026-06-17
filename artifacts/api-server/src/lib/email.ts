import nodemailer from "nodemailer";

function createTransport() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null;
  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT || 587),
    secure: Number(SMTP_PORT) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
}

const FROM = process.env.SMTP_FROM || "Your Urban Physio <hello@yourubanphysio.in>";
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || process.env.SMTP_USER;

export async function sendBookingConfirmation(booking: {
  professionalName: string;
  professionalEmail: string;
  facilityName: string;
  startTime: string;
  endTime: string;
  totalAmount: number;
  tenureType: string;
}) {
  const transport = createTransport();
  if (!transport) return;

  const dateStr = new Date(booking.startTime).toLocaleDateString("en-IN", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });
  const startStr = new Date(booking.startTime).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
  const endStr = new Date(booking.endTime).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });

  const html = `
    <div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#f9fafb;padding:32px;border-radius:12px">
      <div style="background:#0d7a72;padding:24px;border-radius:8px;text-align:center;margin-bottom:24px">
        <h1 style="color:#fff;margin:0;font-size:22px">Booking Confirmed ✓</h1>
        <p style="color:rgba(255,255,255,0.8);margin:8px 0 0;font-size:14px">Your Urban Physio · FC Road, Pune</p>
      </div>
      <p style="color:#374151;font-size:15px">Hi ${booking.professionalName},</p>
      <p style="color:#374151;font-size:15px">Your booking is confirmed! Here are the details:</p>
      <table style="width:100%;border-collapse:collapse;margin:20px 0;background:#fff;border-radius:8px;overflow:hidden;border:1px solid #e5e7eb">
        ${[
          ["Space", booking.facilityName],
          ["Date", dateStr],
          ["Time", `${startStr} – ${endStr}`],
          ["Session Type", booking.tenureType.charAt(0).toUpperCase() + booking.tenureType.slice(1)],
          ["Amount Paid", `₹${booking.totalAmount}`],
        ].map(([k, v]) => `
          <tr>
            <td style="padding:12px 16px;background:#f9fafb;color:#6b7280;font-size:13px;font-weight:600;width:140px;border-bottom:1px solid #e5e7eb">${k}</td>
            <td style="padding:12px 16px;color:#111827;font-size:14px;border-bottom:1px solid #e5e7eb">${v}</td>
          </tr>`).join("")}
      </table>
      <div style="background:#ecfdf5;border:1px solid #a7f3d0;border-radius:8px;padding:16px;margin:20px 0">
        <p style="color:#065f46;font-size:13px;margin:0">📍 <strong>FC Road, Shivajinagar, Pune – 411005</strong><br>
        Free cancellation up to 24 hours before your session. WhatsApp us at +91 98765 43210 for any changes.</p>
      </div>
      <p style="color:#6b7280;font-size:12px;text-align:center;margin-top:24px">© 2025 Your Urban Physio · FC Road, Pune</p>
    </div>`;

  await Promise.allSettled([
    transport.sendMail({ from: FROM, to: booking.professionalEmail, subject: `✓ Booking Confirmed — ${booking.facilityName} on ${dateStr}`, html }),
    ADMIN_EMAIL ? transport.sendMail({ from: FROM, to: ADMIN_EMAIL, subject: `New Booking: ${booking.professionalName} → ${booking.facilityName}`, html }) : Promise.resolve(),
  ]);
}

export async function sendContactAck(contact: {
  name: string;
  email: string;
  subject?: string | null;
  message: string;
}) {
  const transport = createTransport();
  if (!transport) return;

  const html = `
    <div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#f9fafb;padding:32px;border-radius:12px">
      <div style="background:#0d7a72;padding:24px;border-radius:8px;text-align:center;margin-bottom:24px">
        <h1 style="color:#fff;margin:0;font-size:20px">We got your message!</h1>
        <p style="color:rgba(255,255,255,0.8);margin:8px 0 0;font-size:14px">Your Urban Physio</p>
      </div>
      <p style="color:#374151;font-size:15px">Hi ${contact.name},</p>
      <p style="color:#374151;font-size:15px">Thanks for reaching out. We'll get back to you within 24 hours.</p>
      <div style="background:#fff;border:1px solid #e5e7eb;border-radius:8px;padding:16px;margin:20px 0">
        <p style="color:#6b7280;font-size:13px;margin:0 0 6px"><strong>Subject:</strong> ${contact.subject || "General Enquiry"}</p>
        <p style="color:#374151;font-size:14px;margin:0;white-space:pre-wrap">${contact.message}</p>
      </div>
      <p style="color:#374151;font-size:14px">In the meantime, feel free to WhatsApp us at <strong>+91 98765 43210</strong>.</p>
      <p style="color:#6b7280;font-size:12px;text-align:center;margin-top:24px">© 2025 Your Urban Physio · FC Road, Pune</p>
    </div>`;

  const adminHtml = `<div style="font-family:sans-serif;padding:24px">
    <h2>New Contact Message</h2>
    <p><strong>From:</strong> ${contact.name} &lt;${contact.email}&gt;</p>
    <p><strong>Subject:</strong> ${contact.subject || "—"}</p>
    <p><strong>Message:</strong></p>
    <pre style="background:#f3f4f6;padding:12px;border-radius:6px">${contact.message}</pre>
  </div>`;

  await Promise.allSettled([
    transport.sendMail({ from: FROM, to: contact.email, subject: "We received your message — Your Urban Physio", html }),
    ADMIN_EMAIL ? transport.sendMail({ from: FROM, to: ADMIN_EMAIL, subject: `Contact: ${contact.name} — ${contact.subject || "General"}`, html: adminHtml }) : Promise.resolve(),
  ]);
}
