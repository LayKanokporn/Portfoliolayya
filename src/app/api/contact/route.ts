import { NextResponse } from 'next/server';

const NAME_MAX = 100;
const EMAIL_MAX = 200;
const MESSAGE_MAX = 2000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Best-effort per-IP rate limit. Serverless instances are ephemeral so this
// resets on cold start, but it still blocks the common single-instance spam
// script and costs nothing extra to run.
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 3;
const RATE_LIMIT_MAX_TRACKED_IPS = 5_000;
const rateLimitStore = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitStore.get(ip) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  timestamps.push(now);

  if (timestamps.length > RATE_LIMIT_MAX) {
    rateLimitStore.set(ip, timestamps);
    return true;
  }

  // Evict expired entries so the map can't grow unbounded from a flood of
  // distinct (or spoofed) IPs — cap total tracked IPs as a hard backstop.
  rateLimitStore.delete(ip);
  if (rateLimitStore.size >= RATE_LIMIT_MAX_TRACKED_IPS) {
    const oldestKey = rateLimitStore.keys().next().value;
    if (oldestKey !== undefined) rateLimitStore.delete(oldestKey);
  }
  rateLimitStore.set(ip, timestamps);
  return false;
}

// Vercel's edge network sets x-real-ip / the last hop of x-forwarded-for
// itself — clients cannot override that final entry. The client-supplied
// left-most x-forwarded-for entries can be spoofed, so never trust them alone.
function getClientIp(req: Request): string {
  const realIp = req.headers.get('x-real-ip');
  if (realIp) return realIp.trim();

  const forwardedFor = req.headers.get('x-forwarded-for');
  if (forwardedFor) {
    const hops = forwardedFor.split(',').map((h) => h.trim()).filter(Boolean);
    if (hops.length > 0) return hops[hops.length - 1];
  }

  return 'unknown';
}

function stripNewlines(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { success: false, message: 'Too many requests. Please try again in a minute.' },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { success: false, message: 'Invalid request body.' },
        { status: 400 }
      );
    }

    const { name, email, message } = body as Record<string, unknown>;

    if (
      typeof name !== 'string' ||
      typeof email !== 'string' ||
      typeof message !== 'string' ||
      !name.trim() ||
      !email.trim() ||
      !message.trim()
    ) {
      return NextResponse.json(
        { success: false, message: 'Name, email, and message are required.' },
        { status: 400 }
      );
    }

    if (name.length > NAME_MAX || email.length > EMAIL_MAX || message.length > MESSAGE_MAX) {
      return NextResponse.json(
        { success: false, message: 'One or more fields exceed the allowed length.' },
        { status: 400 }
      );
    }

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { success: false, message: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    const safeName = stripNewlines(name);
    const safeEmail = stripNewlines(email);
    const safeMessage = message.trim();

    // Format message
    const textMessage = {
      type: "text",
      text: `📨 New Contact Form Message\n\n👤 Name: ${safeName}\n📧 Email: ${safeEmail}\n\n💬 Message:\n${safeMessage}`
    };

    // Send to LINE Messaging API
    const response = await fetch('https://api.line.me/v2/bot/message/push', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.LINE_CHANNEL_ACCESS_TOKEN}`
      },
      body: JSON.stringify({
        to: process.env.LINE_USER_ID,
        messages: [textMessage]
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('LINE API Error:', errorData);
      throw new Error('Failed to send LINE message');
    }

    return NextResponse.json(
      { success: true, message: 'Message sent successfully!' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Failed to send message:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to send message. Please try again later.' },
      { status: 500 }
    );
  }
}
