import { honeypotTriggered, validateContact } from "@/lib/validation";
import { site } from "@/lib/site";

const hits = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  const windowMs = 60_000;
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < windowMs);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 8;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) {
    return Response.json(
      { ok: false, message: "Too many attempts. Please wait a moment and try again." },
      { status: 429 },
    );
  }

  let payload: Record<string, unknown>;
  try {
    payload = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false, message: "The form data could not be read." }, { status: 400 });
  }

  if (honeypotTriggered(payload)) {
    return Response.json({
      ok: true,
      delivered: false,
      message: site.formNotice,
    });
  }

  const errors = validateContact(payload);
  if (Object.keys(errors).length > 0) {
    return Response.json(
      { ok: false, message: "Please correct the highlighted fields and try again.", errors },
      { status: 400 },
    );
  }

  return Response.json({
    ok: true,
    delivered: false,
    message:
      "Your contact details were checked successfully. No mailbox is connected yet, so this message was not sent to a real inbox.",
  });
}
