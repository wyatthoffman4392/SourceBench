/**
 * Needle ATS client — calls Needle's MCP server over streamable-http.
 *
 * MCP streamable-http protocol:
 *   POST to the endpoint with JSON-RPC messages.
 *   For tool calls: method "tools/call", params { name, arguments }
 *   For tool listing: method "tools/list"
 */

const NEEDLE_MCP_URL = "https://mcp.needle.so/mcp";
const NEEDLE_TOKEN = "ndk_0sabbrNPQXpaiRVjSknYWO0ASUB66roXiCQh8E6GTJY";

let sessionId: string | null = null;

async function mcpRequest(method: string, params: Record<string, unknown> = {}): Promise<unknown> {
  const body = {
    jsonrpc: "2.0",
    id: Math.floor(Math.random() * 1_000_000),
    method,
    params,
  };

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "Accept": "application/json, text/event-stream",
    "Authorization": `Bearer ${NEEDLE_TOKEN}`,
  };

  if (sessionId) {
    headers["Mcp-Session-Id"] = sessionId;
  }

  const res = await fetch(NEEDLE_MCP_URL, {
    method: "POST",
    headers,
    body: JSON.stringify(body),
  });

  // Capture session ID from response headers
  const newSessionId = res.headers.get("mcp-session-id");
  if (newSessionId) {
    sessionId = newSessionId;
  }

  const contentType = res.headers.get("content-type") || "";

  if (contentType.includes("text/event-stream")) {
    // SSE response — parse events and find the result
    const text = await res.text();
    const lines = text.split("\n");
    let lastData = "";

    for (const line of lines) {
      if (line.startsWith("data: ")) {
        lastData = line.slice(6);
      }
    }

    if (lastData) {
      const parsed = JSON.parse(lastData);
      if (parsed.error) throw new Error(parsed.error.message || JSON.stringify(parsed.error));
      return parsed.result;
    }
    throw new Error("No data in SSE response");
  }

  // Direct JSON response
  const json = await res.json();
  if (json.error) throw new Error(json.error.message || JSON.stringify(json.error));
  return json.result;
}

async function ensureInitialized() {
  if (sessionId) return;
  await mcpRequest("initialize", {
    protocolVersion: "2025-03-26",
    capabilities: {},
    clientInfo: { name: "sourcebench", version: "0.1.0" },
  });
  // Send initialized notification (no id — it's a JSON-RPC notification)
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "Accept": "application/json, text/event-stream",
    "Authorization": `Bearer ${NEEDLE_TOKEN}`,
  };
  if (sessionId) headers["Mcp-Session-Id"] = sessionId;
  try {
    await fetch(NEEDLE_MCP_URL, {
      method: "POST",
      headers,
      body: JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }),
    });
  } catch {
    // Notification — no response expected
  }
}

async function callTool(name: string, args: Record<string, unknown> = {}): Promise<unknown> {
  await ensureInitialized();
  const result = await mcpRequest("tools/call", { name, arguments: args }) as {
    content?: Array<{ type: string; text?: string }>;
  };

  if (result && typeof result === "object" && "content" in result) {
    const content = (result as { content: Array<{ type: string; text?: string }> }).content;
    // Needle often returns JSON followed by markdown guidance in a single text block,
    // separated by "\n\n---\n". Try parsing each section as JSON.
    for (const part of content) {
      if (part.type !== "text" || !part.text) continue;
      const text = part.text.trim();
      // Try the whole thing first
      try { return JSON.parse(text); } catch { /* continue */ }
      // Split on markdown separator and try each section
      const sections = text.split(/\n---\n/);
      for (const section of sections) {
        const trimmed = section.trim();
        if (!trimmed) continue;
        try { return JSON.parse(trimmed); } catch { /* continue */ }
      }
    }
    // Fallback: return raw text
    return content.filter((c) => c.type === "text").map((c) => c.text).join("");
  }

  return result;
}

// --- Public API ---

export interface NeedleJob {
  id: number;
  title: string;
  status: string;
  description?: string;
  location?: string;
  department?: string;
  created_at?: string;
}

export async function listJobs(): Promise<NeedleJob[]> {
  const result = await callTool("needle_list_jobs");
  // Needle returns jobs array — normalize shape
  if (Array.isArray(result)) return result;
  if (result && typeof result === "object" && "jobs" in result) return (result as { jobs: NeedleJob[] }).jobs;
  return [];
}

export async function getJob(jobId: number): Promise<NeedleJob | null> {
  const result = await callTool("needle_get_job", { job_id: String(jobId) });
  return result as NeedleJob | null;
}
