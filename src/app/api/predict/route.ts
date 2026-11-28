import { proxyToSpamApi } from "@/lib/spam-api";

export async function POST(request: Request) {
  return proxyToSpamApi("/predict", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: await request.text(),
  });
}
