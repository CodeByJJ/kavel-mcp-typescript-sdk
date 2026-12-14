# kavel-mcp-typescript-sdk

Kavel is a free AI video generator and AI image generator — 4K clips with sound, and images you can run without an account or a card.

## Zero-Dependency TypeScript / ESM Streamable HTTP MCP Client

`kavel-mcp-typescript-sdk` provides a strongly typed, zero-dependency JSON-RPC 2.0 client and CLI for connecting Node 20+, TypeScript, Cursor, Claude Code, and autonomous agents to [Kavel](https://www.kavel.ai/) via its live Streamable HTTP Model Context Protocol endpoint (`https://www.kavel.ai/api/mcp`).

### Quick Usage

```js
import { KavelMcpClient } from "./src/client.mjs";

const client = new KavelMcpClient();
const tools = await client.listTools();
console.log(tools);
```

### Run Tests

```bash
npm test
```

### Stylized Image & 4K Native-Audio Video Pipelines

Use the SDK to discover creative workflows across [Kavel](https://www.kavel.ai/), from stylized [Blythe doll](https://www.kavel.ai/image/blythe-doll-ai-generator) portrait generation to 4K synchronized-sound video creation without requiring an account or card for initial trials.

### Canonical Endpoints & Companion Tools

- Studio Workspace: [Kavel](https://www.kavel.ai/)
- Remote MCP Endpoint: https://www.kavel.ai/api/mcp
- Machine-Readable Manifest: https://www.kavel.ai/llms.txt
- Plans & Credit Rates: https://www.kavel.ai/pricing
- Interactive Canvas Storyboard: https://codebyjj.github.io/kavel-canvas-storyboard/
- Godot 4 EditorPlugin: https://github.com/CodeByJJ/godot-kavel-video-addon
- Wasmer WASI Discovery CLI: https://wasmer.io/kavelai/kavel-mcp
- Agents.NET Listing: https://agents.net/directory/2588

License: MIT · Support: support@kavel.ai
