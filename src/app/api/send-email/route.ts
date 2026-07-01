import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";
export const maxDuration = 30;

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function getTransporter() {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;

  if (!user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });
}

export async function POST(request: NextRequest) {
  try {
    const transporter = getTransporter();
    if (!transporter) {
      console.error("Email credentials not configured");
      return NextResponse.json(
        { error: "Email service is not configured" },
        { status: 503 }
      );
    }

    const body = await request.json();
    const { name, email, phone, projectType, message } = body;

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json(
        { error: "Name, email, and message are required" },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      );
    }

    const safeName = escapeHtml(name.trim());
    const safeEmail = escapeHtml(email.trim());
    const safePhone = phone ? escapeHtml(phone.trim()) : "";
    const safeProjectType = projectType ? escapeHtml(projectType.trim()) : "";
    const safeMessage = escapeHtml(message.trim()).replace(/\n/g, "<br>");

    const from = process.env.GMAIL_USER!;
    const to = process.env.CONTACT_EMAIL || "valliamstechnologies@gmail.com";

    const mailOptions = {
      from,
      to,
      replyTo: email.trim(),
      subject: `New Contact Form Submission from ${name.trim()}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        ${safePhone ? `<p><strong>Phone:</strong> ${safePhone}</p>` : ""}
        ${safeProjectType ? `<p><strong>Project Type:</strong> ${safeProjectType}</p>` : ""}
        <p><strong>Message:</strong></p>
        <p>${safeMessage}</p>
        <hr>
        <p><small>This email was sent from the Valliams Technologies contact form.</small></p>
      `,
    };

    const confirmationOptions = {
      from,
      to: email.trim(),
      subject: "Thank you for contacting Valliams Technologies",
      html: `
        <h2>Thank you for contacting us!</h2>
        <p>Dear ${safeName},</p>
        <p>We have received your message and will get back to you within 24 hours.</p>
        <p><strong>Your submitted information:</strong></p>
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        ${safePhone ? `<p><strong>Phone:</strong> ${safePhone}</p>` : ""}
        ${safeProjectType ? `<p><strong>Project Type:</strong> ${safeProjectType}</p>` : ""}
        <p><strong>Message:</strong></p>
        <p>${safeMessage}</p>
        <hr>
        <p>Best regards,<br>Valliams Technologies Team</p>
        <p><small>This is an automated confirmation email.</small></p>
      `,
    };

    await Promise.all([
      transporter.sendMail(mailOptions),
      transporter.sendMail(confirmationOptions),
    ]);

    return NextResponse.json({ message: "Email sent successfully" });
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 }
    );
  }
}
