import { SITE } from "@/lib/utils";

/** W3C TDMRep: text and data mining rights are reserved for the whole site (EU DSM Art. 4 opt-out). */
export function GET() {
  return Response.json([{ location: "/", "tdm-reservation": 1, "tdm-policy": `${SITE.url}/terms` }], {
    headers: { "Cache-Control": "public, max-age=86400" },
  });
}
