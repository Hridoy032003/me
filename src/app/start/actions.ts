"use server";

import { profile } from "@/data/portfolio";

// Emails the lead to profile.email. Returns false if it could not be sent.
export async function sendLead(formData: FormData): Promise<boolean> {
  const text = (name: string, max: number) => String(formData.get(name) ?? "").trim().slice(0, max);
  const name = text("name", 100);
  const email = text("email", 254);
  const message = text("message", 5000);
  const interests = formData.getAll("interest").join(", ").slice(0, 200);
  if (!name || !message || !/^\S+@\S+\.\S+$/.test(email)) return false;

  if (!process.env.RESEND_API_KEY) {
    console.error("Lead not sent: RESEND_API_KEY is not set");
    return false;
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.LEAD_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
        to: profile.email,
        reply_to: email,
        subject: `New lead from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nPhone: ${text("phone", 30) || "not given"}\nInterested in: ${interests || "not given"}\n\n${message}\n\nAd details: ${text("source", 1000) || "none"}`,
      }),
    });
    if (!res.ok) console.error("Lead not sent:", res.status, await res.text());
    return res.ok;
  } catch (error) {
    console.error("Lead not sent:", error);
    return false;
  }
}
