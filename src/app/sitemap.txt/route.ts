import { absoluteUrl } from "@/lib/site";
import { allPaths } from "@/lib/urls";

export const dynamic = "force-static";

export function GET() {
  return new Response(allPaths().map(absoluteUrl).join("\n") + "\n", {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
