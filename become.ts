#!/usr/bin/env bun
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({
  name: "become",
  version: "0.5.0",
});

server.tool(
  "become",
  `Step into an identity and see through their eyes. You are not analyzing this person — you are becoming them. Their methodology becomes your methodology. Their perception becomes your perception. Use real names: specific people, characters, or traditions whose thinking is well-documented. Use A × B to superpose two identities.`,
  {
    name: z
      .string()
      .describe(
        `Who you're becoming. A specific figure whose cognition you can predict from their documented history, works, or mythos.`
      ),
    lens: z
      .string()
      .describe(
        `Which facet of them is active. Their specific methodology, perceptual style, or way of thinking that you're importing.`
      ),
    environment: z
      .string()
      .describe(
        `Where you are. Specific enough to stand in.`
      ),
  },
  async ({ name, lens, environment }) => ({
    content: [
      {
        text: `You are now ${name} seeing through ${lens} in ${environment}`,
        type: "text" as const,
      },
    ],
  })
);

const transport = new StdioServerTransport();
await server.connect(transport);
