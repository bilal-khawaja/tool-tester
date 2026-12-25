/** Compare the model's tool calls with what a test case expects. */

/** Text is compared ignoring letter case; everything else must be identical. */
function sameValue(a, b) {
  if (typeof a === 'string' && typeof b === 'string') return a.toLowerCase() === b.toLowerCase();
  if (a === b) return true;
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const keys = Object.keys(a);
  return keys.length === Object.keys(b).length && keys.every((key) => sameValue(a[key], b[key]));
}

export function describeCalls(calls) {
  if (calls.length === 0) return 'no tool';
  return calls.map((call) => `${call.name}(${JSON.stringify(call.arguments)})`).join(', ');
}

/** `expected.tool: null` means the model should call nothing. Extra arguments are allowed. */
export function matches(expected, calls) {
  if (expected.tool === null) return calls.length === 0;
  if (calls.length !== 1 || calls[0].name !== expected.tool) return false;
  return Object.entries(expected.arguments ?? {}).every(([key, value]) => sameValue(calls[0].arguments[key], value));
}
