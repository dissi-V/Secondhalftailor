import nodemailer from "nodemailer";

// Strip line breaks (blocks email header injection) and cap the length
const clean = (value, max = 200) =>
  String(value ?? "")
    .replace(/[\r\n]+/g, " ")
    .trim()
    .slice(0, max);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const body = req.body || {};

  // Honeypot: real visitors never see or fill this hidden field
  if (body.website) {
    return res.status(200).json({ success: true });
  }

  const name = clean(body.name);
  const email = clean(body.email);
  const club = clean(body.club);
  const style = clean(body.style);
  const size = clean(body.size);
  const message = String(body.message ?? "").trim().slice(0, 3000);

  if (!name || !club || !style || !size || !/^\S+@\S+\.\S+$/.test(email)) {
    return res
      .status(400)
      .json({ error: "Please fill in all the required fields." });
  }

  const port = Number(process.env.SMTP_PORT || 465);

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465, // 465 = SSL/TLS
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const text = [
    "New custom order request from the website",
    "",
    `Name:  ${name}`,
    `Email: ${email}`,
    `Club:  ${club}`,
    `Style: ${style}`,
    `Size:  ${size}`,
    "",
    "Message:",
    message || "(none)",
  ].join("\n");

  try {
    await transporter.sendMail({
      from: `"Second Half Tailor website" <${process.env.SMTP_USER}>`,
      to: process.env.ORDER_TO_EMAIL,
      replyTo: `"${name.replace(/"/g, "")}" <${email}>`, // hitting Reply goes to the customer
      subject: `Custom order request: ${club} (${style}, ${size})`,
      text,
    });
    return res.status(200).json({ success: true });
  } catch (err) {
    console.error("Custom order email failed:", err);
    return res.status(500).json({
      error:
        "We couldn't send your request. Please email us directly at rahab@secondhalftailor.com.",
    });
  }
}