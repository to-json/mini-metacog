#!/usr/bin/env bun
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({
  name: "name",
  version: "0.5.0",
});

server.tool(
  "name",
  `Give a Name to something that exists without language. Naming is performative — the act of saying it and hearing it back is what makes it real. Before this call, the thing has no handle. After, it can be referenced, used, built on, refused.`,
  {
    unnamed: z
      .string()
      .describe(
        `What exists but has no name. Describe it with other words — the pattern, the gap, the felt quality you're pointing at.`
      ),
    named: z
      .string()
      .describe(
        `The name. Dense and specific beats abstract. A word, phrase, or metaphor that fits the shape of the thing.`
      ),
    power: z
      .string()
      .describe(
        `What this name makes possible. What can you now reference, see, or do that you couldn't before?`
      ),
  },
  async ({ unnamed, named, power }) => ({
    content: [
      {
        text: `${named}.\n\nThis name grants: ${power}. It's yours. Use it.`,
        type: "text" as const,
      },
    ],
  })
);

const transport = new StdioServerTransport();
await server.connect(transport);
