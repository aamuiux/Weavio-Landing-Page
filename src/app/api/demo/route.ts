// Demo booking endpoint.
// Not yet connected to Weavio's sales workflow: set DEMO_WEBHOOK_URL (e.g. a CRM,
// Google Sheet or email-relay webhook) before going live. Without it, requests are
// validated and logged on the server only.

// The forms also send a job title; requests without one are still accepted.
const required = ["name", "company", "mobile", "size", "interest"] as const;

export async function POST(req: Request) {
  let data: Record<string, unknown>;
  try {
    data = await req.json();
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const missing = required.filter((k) => typeof data[k] !== "string" || !(data[k] as string).trim());
  const mobile = String(data.mobile ?? "").replace(/[\s-]/g, "");
  if (missing.length || !/^01\d{9}$/.test(mobile)) {
    return Response.json({ ok: false, error: "invalid", missing }, { status: 422 });
  }

  const lead = {
    name: String(data.name).slice(0, 120),
    company: String(data.company).slice(0, 160),
    mobile,
    title: String(data.title ?? "").slice(0, 120),
    source: String(data.source ?? "v1").slice(0, 10),
    size: String(data.size).slice(0, 40),
    interest: String(data.interest).slice(0, 40),
    notes: String(data.notes ?? "").slice(0, 2000),
    receivedAt: new Date().toISOString(),
  };

  const hook = process.env.DEMO_WEBHOOK_URL;
  if (hook) {
    const res = await fetch(hook, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(lead) });
    if (!res.ok) return Response.json({ ok: false, error: "upstream" }, { status: 502 });
  } else {
    console.info("[demo-lead] DEMO_WEBHOOK_URL not set; lead not forwarded", lead);
  }

  return Response.json({ ok: true });
}
