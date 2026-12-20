import { handleMessage, PROTOCOL_VERSION } from "@/lib/mcp";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version",
};

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }, { status: 400, headers: CORS });
  }
  const messages = Array.isArray(body) ? body : [body];
  const replies = (
    await Promise.all(
      messages.map((m) =>
        m && typeof m === "object" && "method" in m ? handleMessage(m as never) : { jsonrpc: "2.0", id: null, error: { code: -32600, message: "Invalid Request" } },
      ),
    )
  ).filter((r): r is object => r !== null);

  if (replies.length === 0) return new Response(null, { status: 202, headers: CORS });
  return Response.json(Array.isArray(body) ? replies : replies[0], {
    headers: { ...CORS, "Mcp-Protocol-Version": PROTOCOL_VERSION },
  });
}

/** This server does not push messages, so there is no SSE stream to open. */
export function GET() {
  return new Response("AiStack MCP: POST JSON-RPC messages to this URL.", { status: 405, headers: { ...CORS, Allow: "POST" } });
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS });
}
