#!/usr/bin/env node
import { KavelMcpClient, DEFAULT_ENDPOINT } from "../src/client.mjs";
const cmd = process.argv[2] || "tools";
const client = new KavelMcpClient({ endpoint: process.env.KAVEL_MCP_URL || DEFAULT_ENDPOINT });
if (cmd === "init") {
  console.log(JSON.stringify(await client.initialize(), null, 2));
} else {
  console.log(JSON.stringify(await client.listTools(), null, 2));
}
