/** Direct OpenAI calls through the dev server proxy. This path does not use AI Connect. */

export const OPENAI_MODEL = __OPENAI_MODEL__;

export async function askOpenAI(systemPrompt, sentence, tools) {
  const response = await fetch('/openai/responses', {
    method: 'POST',
    signal: AbortSignal.timeout(60_000),
    headers: { 'content-type': 'application/json', 'x-tool-tester': '1' },
    body: JSON.stringify({
      model: OPENAI_MODEL,
      store: false,
      instructions: systemPrompt,
      input: sentence,
      tools: tools.map(({ name, description, inputSchema }) => ({
        type: 'function', name, description, parameters: inputSchema, strict: false,
      })),
    }),
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error?.message ?? `OpenAI request failed (${response.status})`);
  return body.output
    .filter((item) => item.type === 'function_call')
    .map((item) => ({ id: item.call_id, name: item.name, arguments: JSON.parse(item.arguments) }));
}
