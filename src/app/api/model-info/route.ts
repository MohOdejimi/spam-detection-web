import { proxyToSpamApi } from "@/lib/spam-api";

export async function GET() {
  return proxyToSpamApi("/model-info");
}
