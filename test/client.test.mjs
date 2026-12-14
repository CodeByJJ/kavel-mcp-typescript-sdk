import test from "node:test";
import assert from "node:assert/strict";
import { KavelMcpClient, DEFAULT_ENDPOINT } from "../src/client.mjs";

test("buildRpc increments JSON-RPC 2.0 request IDs cleanly", () => {
  const client = new KavelMcpClient();
  const r1 = client.buildRpc("initialize", {});
  const r2 = client.buildRpc("tools/list", {});
  assert.equal(r1.jsonrpc, "2.0");
  assert.equal(r1.id, 1);
  assert.equal(r2.id, 2);
  assert.equal(client.endpoint, DEFAULT_ENDPOINT);
});

test("callRpc parses Streamable HTTP text/event-stream responses", async () => {
  const mockFetch = async () => new Response("event: message\ndata: {\"jsonrpc\":\"2.0\",\"id\":1,\"result\":{\"tools\":[{\"name\":\"discover_tools\"}]}}\n\n", {
    status: 200,
    headers: { "content-type": "text/event-stream" }
  });
  const client = new KavelMcpClient({ fetchImpl: mockFetch });
  const res = await client.listTools();
  assert.equal(res.result.tools[0].name, "discover_tools");
});
