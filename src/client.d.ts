export declare const DEFAULT_ENDPOINT: string;
export declare const LLMS_MANIFEST_URL: string;

export interface KavelMcpOptions {
  endpoint?: string;
  fetchImpl?: typeof fetch;
  headers?: Record<string, string>;
}

export interface JsonRpcRequest {
  jsonrpc: "2.0";
  id: number;
  method: string;
  params: Record<string, unknown>;
}

export declare class KavelMcpClient {
  endpoint: string;
  constructor(options?: KavelMcpOptions);
  buildRpc(method: string, params?: Record<string, unknown>): JsonRpcRequest;
  callRpc(method: string, params?: Record<string, unknown>): Promise<Record<string, unknown>>;
  initialize(clientInfo?: { name: string; version: string }): Promise<Record<string, unknown>>;
  listTools(): Promise<Record<string, unknown>>;
  callTool(name: string, args?: Record<string, unknown>): Promise<Record<string, unknown>>;
}
