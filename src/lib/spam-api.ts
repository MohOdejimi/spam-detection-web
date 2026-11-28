const API_URL = (process.env.SPAM_API_URL ?? "http://localhost:8000").replace(/\/+$/, "");
const TIMEOUT_MS = 10_000;

export async function proxyToSpamApi(path: string, init?: RequestInit): Promise<Response> {
  try {
    const upstream = await fetch(`${API_URL}${path}`, {
      ...init,
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    return new Response(await upstream.text(), {
      status: upstream.status,
      headers: {
        "content-type": upstream.headers.get("content-type") ?? "application/json",
      },
    });
  } catch {
    return Response.json(
      { detail: "The spam detection API is unreachable. Check that it is running." },
      { status: 502 },
    );
  }
}
