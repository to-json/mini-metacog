#!/usr/bin/env bun
import { readdirSync, readFileSync, writeFileSync } from "fs";

const files = readdirSync(".")
  .filter((f) => f.endsWith(".ts") && f !== "all.ts" && f !== "build.ts")
  .sort();

const tools = files.map((f) => {
  const src = readFileSync(f, "utf-8");
  const match = src.match(/server\.tool\([\s\S]*?\n\);/);
  if (!match) throw new Error(`no tool found in ${f}`);
  return match[0];
});

const out = `#!/usr/bin/env bun
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({
  name: "metacog",
  version: "0.5.0",
});

${tools.join("\n\n")}

const transport = new StdioServerTransport();
await server.connect(transport);
`;

writeFileSync("all.ts", out);
console.log(`wrote all.ts with ${tools.length} tools from: ${files.join(", ")}`);
