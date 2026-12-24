import { NextResponse } from "next/server";
import React from "react";
import { render } from "@react-email/render";
import { resend } from "@/lib/resend";
import AdminEmail from "@/components/widgets/email/Admin-Email";
import UserEmail from "@/components/widgets/email/User-Email";

const DISPOSABLE_DOMAINS = new Set([
  "mailinator.com",
  "tempmail.com",
  "temp-mail.org",
  "10minutemail.com",
  "guerrillamail.com",
  "yopmail.com",
  "trashmail.com",
  "throwawaymail.com",
  "fakeinbox.com",
  "getnada.com",
  "sharklasers.com",
  "dispostable.com",
  "maildrop.cc",
  "mintemail.com",
]);

const SPAM_PATTERNS = [
  /\b(viagra|cialis|casino|lottery|bitcoin|crypto\s*investment|forex\s*signal)\b/i,
  /\b(buy\s+backlinks|seo\s+services|cheap\s+traffic|guest\s+post)\b/i,
];

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 3;
const ipRequests = new Map<string, number[]>();

function looksLikeGibberish(text: string): boolean {
  const trimmed = text.trim();
  if (!trimmed) return true;
  // Single long token with no spaces (e.g. "HlFeyhjyztkCaYrDxskfHnT")
  if (!/\s/.test(trimmed) && trimmed.length >= 12) {
    // Mixed-case transitions inside a single word (e.g. "nljPLYlUuzKMrNbe")
    const caseTransitions = (trimmed.match(/[a-z][A-Z]|[A-Z][a-z]/g) ?? []).length;
    if (caseTransitions >= 3) return true;
    // 5+ consecutive consonants
    if (/[bcdfghjklmnpqrstvwxyz]{5,}/i.test(trimmed)) return true;
  }
  return false;
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipRequests.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS,
  );
  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  return false;
}

export async function POST(req: Request) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 },
      );
    }

    const values = await req.json();
    const { name, email, phone, message, website } = values;

    // Honeypot check: bots often fill hidden fields
    if (website) {
      return NextResponse.json({ success: true });
    }

    if (!email || !name || !phone || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    const trimmedEmail = String(email).trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(trimmedEmail)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    const domain = trimmedEmail.split("@")[1];
    if (DISPOSABLE_DOMAINS.has(domain)) {
      return NextResponse.json(
        { error: "Disposable email addresses are not allowed." },
        { status: 400 },
      );
    }

    const messageText = String(message);
    if (looksLikeGibberish(String(name)) || looksLikeGibberish(messageText)) {
      return NextResponse.json(
        { error: "Please enter a valid name and message." },
        { status: 400 },
      );
    }

    const urlMatches = messageText.match(/https?:\/\/\S+/gi) ?? [];
    if (urlMatches.length > 2 || SPAM_PATTERNS.some((re) => re.test(messageText))) {
      return NextResponse.json(
        { error: "Your message was flagged as spam." },
        { status: 400 },
      );
    }

    const adminHtml = await render(
      React.createElement(AdminEmail, {
        name,
        email,
        phone,
        message,
      }),
    );
    const userHtml = await render(
      React.createElement(UserEmail, { name, email }),
    );

    await resend.emails.send({
      from: `Digixito Media Pvt. Ltd. <${process.env.NO_REPLY_EMAIL}>`,
      to: [process.env.ADMIN_EMAIL!],
      bcc: process.env.BCC_EMAIL ? [process.env.BCC_EMAIL] : [],
      subject: `New Contact Inquiry from ${name}`,
      html: adminHtml,
    });

    await resend.emails.send({
      from: `Digixito Media Pvt. Ltd. <${process.env.NO_REPLY_EMAIL}>`,
      to: email,
      subject: "Thank you for reaching out to Digixito Media Pvt. Ltd.!",
      html: userHtml,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Resend error:", err);
    return NextResponse.json(
      {
        error: "Failed to send emails",
        details: err instanceof Error ? err.message : String(err),
      },
      { status: 500 },
    );
  }
}
