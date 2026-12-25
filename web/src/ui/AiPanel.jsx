import { OPENAI_MODEL } from '../services/openai.js';
import { Badge } from './components/badge.jsx';
import { Panel } from './Panel.jsx';

const SOURCES = [
  { id: 'openrouter', name: 'OpenRouter', model: __OPENROUTER_MODEL__, note: 'Sign in on this page. Models ending in :free need no credits.' },
  { id: 'wallet', name: 'AI Wallet', model: 'Picked in your wallet', note: 'Needs the AI Wallet browser extension.' },
  { id: 'openai', name: 'OpenAI', model: OPENAI_MODEL, note: 'Local use only. Key stays in web/.env.' },
];

/** Each card selects its source; the chosen one is blue. */
export function AiPanel({ status, connected, selected, onOpenRouter, onWallet, onOpenAI }) {
  const actions = { openrouter: onOpenRouter, wallet: onWallet, openai: onOpenAI };
  return (
    <Panel id="ai" step="2" title="Your AI" badge={
      <Badge role="status" variant={connected ? 'success' : 'destructive'}>{connected ? 'Connected' : 'Disconnected'}</Badge>
    }>
      <div className="flex flex-1 flex-col justify-center gap-2">
        {SOURCES.map(({ id, name, model, note }) => (
          <button key={id} type="button" aria-pressed={selected === id} onClick={actions[id]}
            className={`cursor-pointer rounded-xl border px-3 py-2.5 text-left text-xs transition-colors ${
              selected === id ? 'border-accent bg-accent/15' : 'border-border hover:border-muted'}`}>
            <span className="flex flex-wrap justify-between gap-x-3">
              <span className="font-semibold">{name}</span>
              <span className="break-all text-[10px] text-muted">{model}</span>
            </span>
            <span className="mt-2 block text-[10px] text-muted">{note}</span>
          </button>
        ))}
      </div>
      {status && <p className="break-words text-center text-xs text-muted">{status}</p>}
    </Panel>
  );
}
