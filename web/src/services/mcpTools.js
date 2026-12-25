import { McpToolSource } from '@tensorpass/aiconnect';

/** Ask the MCP server which tools it has. Nothing here calls a tool. */
export function listTools(address) {
  return new McpToolSource(address, 'tool-tester', { announce: false }).listTools();
}
