import { NextResponse } from "next/server";

/**
 * Contact form endpoint. Validates input and (in production) would forward
 * to an email service / CRM. Swap the TODO block for Resend, Supabase, etc.
 */
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const message = String(body.message ?? "").trim();

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Please fill in all required fields." }, { status: 400 });
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    // TODO: integrate a real delivery mechanism, e.g.:
    //   await resend.emails.send({ ... })
    //   await supabase.from("leads").insert({ name, email, message })
    console.log("New lead:", { name, email, budget: body.budget, message });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
