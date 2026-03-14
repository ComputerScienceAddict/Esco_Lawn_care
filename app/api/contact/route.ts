import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const RECIPIENT = "Gallagher.escobedo@gmail.com";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_ADDRESS,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      name,
      phone,
      address,
      email,
      services,
      frequency,
      notes,
      referral,
    } = body;

    if (!name?.trim() || !phone?.trim() || !address?.trim()) {
      return NextResponse.json(
        { error: "Name, phone, and address are required." },
        { status: 400 }
      );
    }

    if (!process.env.GMAIL_ADDRESS || !process.env.GMAIL_APP_PASSWORD) {
      return NextResponse.json(
        { error: "Email configuration is missing." },
        { status: 500 }
      );
    }

    const servicesList = Array.isArray(services) ? services.join(", ") : services || "None selected";
    const html = `
      <h2>New Service Request – Esco Lawn Care & More</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Address:</strong> ${address}</p>
      <p><strong>Email:</strong> ${email || "Not provided"}</p>
      <p><strong>Services interested in:</strong> ${servicesList}</p>
      <p><strong>Service frequency:</strong> ${frequency || "Not selected"}</p>
      <p><strong>Notes:</strong> ${notes || "None"}</p>
      <p><strong>How did they hear about us:</strong> ${referral || "Not specified"}</p>
    `;

    await transporter.sendMail({
      from: process.env.GMAIL_ADDRESS,
      to: RECIPIENT,
      replyTo: email || process.env.GMAIL_ADDRESS,
      subject: `Service Request from ${name} – Esco Lawn Care`,
      text: `
New Service Request – Esco Lawn Care & More

Name: ${name}
Phone: ${phone}
Address: ${address}
Email: ${email || "Not provided"}
Services interested in: ${servicesList}
Service frequency: ${frequency || "Not selected"}
Notes: ${notes || "None"}
How did they hear about us: ${referral || "Not specified"}
      `.trim(),
      html,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact form error:", err);
    return NextResponse.json(
      { error: "Failed to send your request. Please try calling or emailing directly." },
      { status: 500 }
    );
  }
}
