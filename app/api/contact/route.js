import { NextResponse } from "next/server";
import { PUBLIC_LINKS } from "@/lib/constants";

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, subject, message, website } = body;

    // Honeypot spam check: if 'website' field is populated, silently reject spam bots
    if (website && website.trim() !== "") {
      return NextResponse.json(
        { success: true, message: "Thank you! Your message has been sent successfully." },
        { status: 200 }
      );
    }

    // Input Validation
    if (!name || name.trim().length < 2) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid name (at least 2 characters)." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email.trim())) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!subject || subject.trim().length < 3) {
      return NextResponse.json(
        { success: false, message: "Please provide a subject (at least 3 characters)." },
        { status: 400 }
      );
    }

    if (!message || message.trim().length < 10) {
      return NextResponse.json(
        { success: false, message: "Please provide a message (at least 10 characters)." },
        { status: 400 }
      );
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();

    // 1. Send via Resend if configured
    const resendKey = process.env.RESEND_API_KEY?.trim();
    if (resendKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>",
          to: [PUBLIC_LINKS.EMAIL],
          reply_to: cleanEmail,
          subject: `[Portfolio] ${cleanSubject}`,
          text: `From: ${cleanName} (${cleanEmail})\n\n${cleanMessage}`,
        }),
      });

      if (resendRes.ok) {
        return NextResponse.json(
          {
            success: true,
            message: "Thank you! Your message has been sent directly to my inbox.",
          },
          { status: 200 }
        );
      } else {
        const errBody = await resendRes.text().catch(() => "");
        console.warn(`Resend send failed (HTTP ${resendRes.status}):`, errBody.slice(0, 200));
      }
    }

    // 2. Send via Web3Forms if configured
    const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
    if (web3FormsKey) {
      const w3fRes = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: web3FormsKey,
          name: cleanName,
          email: cleanEmail,
          subject: `[Portfolio] ${cleanSubject}`,
          message: cleanMessage,
        }),
      });

      const w3fData = await w3fRes.json().catch(() => null);
      if (w3fRes.ok && w3fData?.success) {
        return NextResponse.json(
          {
            success: true,
            message: "Thank you! Your message has been sent directly to my inbox.",
          },
          { status: 200 }
        );
      } else {
        console.warn(`Web3Forms send failed (HTTP ${w3fRes.status}):`, w3fData?.message || "unknown error");
      }
    }

    // 3. Fallback to pre-filled mailto when no email provider key is configured
    return NextResponse.json(
      {
        success: true,
        fallback: "mailto",
        message: `Opening your email app to send directly to ${PUBLIC_LINKS.EMAIL}...`,
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "An unexpected error occurred. Please try again later." },
      { status: 500 }
    );
  }
}
