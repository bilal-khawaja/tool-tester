import { useEffect, useState } from 'react';
import { parseCases } from '../core/cases.js';
import { runCases } from '../core/runner.js';
import {
  askModel, connectWallet, onConnectionChange, requestDelayMs, selectOpenAI, signInOpenRouter,
} from '../services/ai.js';
import { listTools } from '../services/mcpTools.js';
import { AiPanel } from './AiPanel.jsx';
import { Navbar } from './Navbar.jsx';
import { ResultsPanel } from './ResultsPanel.jsx';
import { addressOf, casesOf, SAMPLES } from './samples.js';
import { ServerPanel } from './ServerPanel.jsx';
import { TestsPanel } from './TestsPanel.jsx';

/** Only what the badge does not say: progress and errors. */
function describeStatus(state) {
  if (state.status === 'connected') return '';
  if (state.status === 'noWallet' || state.status === 'disconnected') return state.signInFailure?.message ?? '';
  return state.message ?? `${state.status}...`;
}

export function App() {
  const [sample, setSample] = useState('shop');
  const [address, setAddress] = useState(addressOf('shop'));
  const [cases, setCases] = useState(casesOf('shop'));
  const [repeats, setRepeats] = useState('1');
  const [tools, setTools] = useState([]);
  const [results, setResults] = useState([]);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const [connected, setConnected] = useState(false);
  const [running, setRunning] = useState(false);
  const [selected, setSelected] = useState(null);

  useEffect(() => onConnectionChange((state) => {
    setStatus(describeStatus(state));
    setConnected(state.status === 'connected');
    // A sign in kept from an earlier visit is highlighted without a press.
    if (state.status === 'connected') {
      setSelected((current) => current ?? (state.account === 'openrouter' ? 'openrouter' : 'wallet'));
    }
  }), []);

  function choose(source, action) {
    setSelected(source);
    return attempt(action);
  }

  /** Run an action and show its error on the page. */
  async function attempt(action) {
    setMessage('');
    try {
      await action();
    } catch (error) {
      setMessage(error.message);
    }
  }

  function clearRun() {
    setTools([]);
    setResults([]);
    setMessage('');
  }

  function chooseSample(name) {
    setSample(name);
    setAddress(addressOf(name));
    setCases(casesOf(name));
    clearRun();
  }

  function changeAddress(value) {
    setAddress(value);
    clearRun();
  }

  const load = () => attempt(async () => setTools(await listTools(address)));

  const run = () => attempt(async () => {
    if (tools.length === 0) throw new Error('Load tools first');
    const parsed = parseCases(cases, tools.map((tool) => tool.name));
    const count = Math.min(10, Math.max(1, Number(repeats) || 1));
    setResults([]);
    setRunning(true);
    try {
      await runCases({
        cases: parsed, tools, repeats: count, askModel, delayMs: requestDelayMs(),
        onRequest: (number, total) => setMessage(`Waiting for request ${number} of ${total}...`),
        onResult: (result) => setResults((previous) => [...previous, result]),
      });
      setMessage('Done');
    } finally {
      setRunning(false);
    }
  });

  return (
    <>
      <Navbar />
      <main id="top" className="mx-auto flex max-w-5xl flex-col gap-4 px-5 py-8">
        <header>
          <h1 className="text-2xl font-bold">Does the model pick the right tool?</h1>
          <p className="text-muted">Test tool choice against your MCP server. Tools are never executed.</p>
        </header>
          <div className="grid gap-4 md:grid-cols-2">
          <ServerPanel samples={SAMPLES} sample={sample} onSample={chooseSample} address={address}
            onAddress={changeAddress} tools={tools} onLoad={load} />
          <AiPanel status={status} connected={connected} selected={selected} onOpenRouter={() => choose('openrouter', signInOpenRouter)}
            onWallet={() => choose('wallet', connectWallet)} onOpenAI={() => choose('openai', selectOpenAI)} />
        </div>
        <TestsPanel cases={cases} onCases={setCases} repeats={repeats} onRepeats={setRepeats}
          running={running} onRun={run} />
        <ResultsPanel message={message} results={results} />
      </main>
    </>
  );
}
