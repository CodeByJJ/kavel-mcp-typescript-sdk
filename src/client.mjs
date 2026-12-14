export const DEFAULT_ENDPOINT = "https://www.kavel.ai/api/mcp";
export const LLMS_MANIFEST_URL = "https://www.kavel.ai/llms.txt";

export class KavelMcpClient {
  constructor({ endpoint = DEFAULT_ENDPOINT, fetchImpl = globalThis.fetch, headers = {} } = {}) {
    this.endpoint = endpoint;
    this.fetchImpl = fetchImpl;
    this.headers = headers;
    this._id = 0;
  }

  buildRpc(method, params = {}) {
    this._id += 1;
    return { jsonrpc: "2.0", id: this._id, method, params };
  }

  async callRpc(method, params = {}) {
    const payload = this.buildRpc(method, params);
    const res = await this.fetchImpl(this.endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json, text/event-stream",
        ...this.headers
      },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error(`MCP HTTP ${res.status}: ${await res.text()}`);
    const ct = res.headers.get("content-type") || "";
    const text = await res.text();
    if (ct.includes("text/event-stream")) {
      const dataLine = text.split(/\r?\n/).find((l) => l.startsWith("data:"));
      return dataLine ? JSON.parse(dataLine.slice(5).trim()) : { raw: text };
    }
    return JSON.parse(text);
  }

  initialize(clientInfo = { name: "kavel-mcp-typescript-sdk", version: "0.1.0" }) {
    return this.callRpc("initialize", { protocolVersion: "2025-03-26", capabilities: {}, clientInfo });
  }

  listTools() {
    return this.callRpc("tools/list", {});
  }

  callTool(name, args = {}) {
    return this.callRpc("tools/call", { name, arguments: args });
  }
}
