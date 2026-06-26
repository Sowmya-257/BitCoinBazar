import { NextResponse } from "next/server";

// Helper function to sanitize strings (prevent HTML/XSS injection)
function sanitizeString(str: string): string {
  if (!str) return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .replace(/\//g, "&#x2F;")
    .trim();
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, subject, message } = body;

    // 1. Check required fields
    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { error: "Required fields are missing." },
        { status: 400 }
      );
    }

    // 2. Type validation
    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof phone !== "string" ||
      typeof message !== "string" ||
      (subject && typeof subject !== "string")
    ) {
      return NextResponse.json(
        { error: "Invalid data types provided." },
        { status: 400 }
      );
    }

    // 3. String length limits (prevent DDoS / buffer exhaustion)
    if (name.length > 100) {
      return NextResponse.json({ error: "Name is too long." }, { status: 400 });
    }
    if (email.length > 150) {
      return NextResponse.json({ error: "Email is too long." }, { status: 400 });
    }
    if (phone.length > 30) {
      return NextResponse.json({ error: "Phone number is too long." }, { status: 400 });
    }
    if (message.length > 1000) {
      return NextResponse.json({ error: "Message is too long (max 1000 characters)." }, { status: 400 });
    }

    // 4. Regex email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format." },
        { status: 400 }
      );
    }

    // 5. Input Sanitization
    const cleanName = sanitizeString(name);
    const cleanEmail = sanitizeString(email);
    const cleanPhone = sanitizeString(phone);
    const cleanSubject = sanitizeString(subject || "General Inquiry");
    const cleanMessage = sanitizeString(message);

    // In production, we would hook up nodemailer, SendGrid, or AWS SES here.
    // For this exchange, we print to the server console securely.
    console.log("================ SECURE CONTACT FORM SUBMISSION ================");
    console.log(`Timestamp: ${new Date().toISOString()}`);
    console.log(`Name: ${cleanName}`);
    console.log(`Email: ${cleanEmail}`);
    console.log(`Phone: ${cleanPhone}`);
    console.log(`Subject: ${cleanSubject}`);
    console.log(`Message: ${cleanMessage}`);
    console.log("=================================================================");

    return NextResponse.json(
      { success: true, message: "Request received successfully." },
      { status: 200 }
    );
  } catch (err) {
    console.error("API error:", err);
    return NextResponse.json(
      { error: "Internal Server Error." },
      { status: 500 }
    );
  }
}
