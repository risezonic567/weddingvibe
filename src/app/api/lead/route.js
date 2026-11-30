import nodemailer from "nodemailer";

export async function POST(req) {
  try {
    const d = await req.json();

    if (!d.name?.trim() || !/^[0-9]{10}$/.test(d.phone || "")) {
      return Response.json({ error: "Invalid data" }, { status: 400 });
    }

    const clean = (v) => String(v ?? "-").slice(0, 100);

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 465),
      secure: Number(process.env.SMTP_PORT || 465) === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });

    await transporter.sendMail({
      from: `"Weddingsvibe Leads" <${process.env.SMTP_USER}>`,
      to: process.env.LEAD_TO_EMAIL,
      subject: `New lead: ${clean(d.city)} | ${clean(d.guests)} guests`,
      text: [
        `Name: ${clean(d.name)}`,
        `Phone: ${clean(d.phone)}`,
        `City: ${clean(d.city)}`,
        `Guests: ${clean(d.guests)}`,
        `Budget: ${clean(d.budget)}`,
        `Date: ${clean(d.date)}`,
        `Source: ${clean(d.source)}`,
      ].join("\n"),
    });

    return Response.json({ ok: true });
  } catch (e) {
    console.error(e);
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}