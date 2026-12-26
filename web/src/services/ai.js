import { AiConnect, finishSignIn } from '@tensorpass/aiconnect';
import { askOpenAI, OPENAI_MODEL } from './openai.js';

const SYSTEM_PROMPT = 'You are a support assistant. Use a tool when one fits the request. Otherwise answer in text.';

const TIMEOUT_MS = 60_000;

export const isSignInPopup = finishSignIn() === 'window';

const client = new AiConnect({ freeAnswers: false, openRouterModel: __OPENROUTER_MODEL__ });

let selected = null;
let notify = () => {};
let walletNote = null;

function matchesSelection(state) {
  if (selected === 'openrouter') return state.account === 'openrouter';
  if (selected === 'wallet') return !state.account;
  return true;
}

export function requestDelayMs() {
  return selected !== 'openai' && client.state.account === 'openrouter' && __OPENROUTER_MODEL__.endsWith(':free') ? 3200 : 0;
}

function publish() {
  if (selected === 'openai') {
    notify({ status: 'connected', providerName: 'OpenAI (direct)', model: OPENAI_MODEL });
    return;
  }
  const { state } = client;
  if (state.status === 'connected' && matchesSelection(state)) notify(state);
  else if (selected === 'wallet' && walletNote) notify(walletNote);
  else notify(state.status === 'connected' ? { status: 'disconnected' } : state);
}

export function onConnectionChange(listener) {
  notify = listener;
  client.subscribe(publish);
  publish();
}

export function selectOpenAI() {
  selected = 'openai';
  publish();
}

export async function connectWallet() {
  selected = 'wallet';
  walletNote = { status: 'connecting', message: 'Waiting for AI Wallet. Unlock it and approve this site.' };
  publish();
  await client.connect();
  const wallet = client.state.account ? client.walletState : client.state;
  let problem = '';
  if (!client.walletHost) {
    problem = `AI Wallet not found. Install it from ${client.installUrl} and reload, or use OpenRouter.`;
  } else if (wallet?.status !== 'connected') {
    problem = wallet?.message ?? 'AI Wallet did not connect. Unlock it, then click the card again.';
  }
  walletNote = problem ? { status: 'disconnected', signInFailure: { message: problem } } : null;
  publish();
}

export async function signInOpenRouter() {
  selected = 'openrouter';
  client.answerWith('web');
  publish();
  await client.signIn('openrouter');
}

export async function askModel(sentence, tools) {
  if (selected === 'openai') return askOpenAI(SYSTEM_PROMPT, sentence, tools);
  const { state } = client;
  if (state.status !== 'connected' || !matchesSelection(state)) throw new Error('Connect your AI first');
  console.info('[tool-tester] request', { provider: state.providerName, model: state.model, sentence });
  const started = Date.now();
  const seconds = () => (Date.now() - started) / 1000;
  try {
    const response = await state.session.chat({
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: sentence },
      ],
      tools,
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    console.info('[tool-tester] reply', { seconds: seconds(), model: response.model, toolCalls: response.message.toolCalls ?? [] });
    return response.message.toolCalls ?? [];
  } catch (error) {
    console.error('[tool-tester] failed', { message: error.message, status: error.status, code: error.code });
    if (error.name === 'TimeoutError') throw new Error(`No reply in ${TIMEOUT_MS / 1000} seconds`);
    throw error;
  }
}
