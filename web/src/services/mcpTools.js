import { McpToolSource } from '@tensorpass/aiconnect';

export function listTools(address) {
  return new McpToolSource(address, 'tool-tester', { announce: false }).listTools();
}
