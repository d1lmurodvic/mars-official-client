export const dynamic = "force-dynamic";

type LeadPayload = {
  fbp?: string;
  landingUrl?: string;
  name?: string;
  page?: string;
  phone?: string;
  referrer?: string;
};

const DEFAULT_LANDING_URL = "https://marsit.uz/#cta";

export async function POST(request: Request) {
  let payload: LeadPayload;

  try {
    payload = (await request.json()) as LeadPayload;
  } catch {
    return Response.json(
      { message: "Invalid request body." },
      { status: 400 },
    );
  }

  const name = payload.name?.trim();
  const phone = payload.phone?.trim();

  if (!name || !phone) {
    return Response.json(
      { message: "Name and phone are required." },
      { status: 400 },
    );
  }

  const params = new URLSearchParams({
    fbp: payload.fbp?.trim() || "",
    landing_url: payload.landingUrl?.trim() || DEFAULT_LANDING_URL,
    name,
    page: payload.page?.trim() || "/uz",
    phone,
    referrer: payload.referrer?.trim() || "",
  });

  try {
    const upstream = await fetch(
      `https://api.marsit.uz/api/v1/leads/landing-form?${params.toString()}`,
      {
        method: "POST",
        cache: "no-store",
        headers: {
          Accept: "application/json, text/plain, */*",
        },
      },
    );

    const text = await upstream.text();

    if (!upstream.ok) {
      return Response.json(
        {
          message: "Upstream lead submission failed.",
          status: upstream.status,
          details: text.slice(0, 500),
        },
        { status: 502 },
      );
    }

    return Response.json({
      ok: true,
      status: upstream.status,
      response: text,
    });
  } catch {
    return Response.json(
      { message: "Could not reach Mars IT lead API." },
      { status: 502 },
    );
  }
}
