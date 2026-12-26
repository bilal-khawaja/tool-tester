import { useEffect, useState } from 'react';
import { parseCases } from '../core/cases.js';
import { runCases } from '../core/runner.js';
import {
  askModel, connectWallet, onConnectionChange, requestDelayMs, selectOpenAI, signInOpenRouter,
} from '../services/ai.js';
import { listTools } from '../services/mcpTools.js';
import { AiPanel } from './AiPanel.jsx';
import { Alert } from './components/alert.jsx';
import { Navbar } from './Navbar.jsx';
import { ResultsPanel } from './ResultsPanel.jsx';
import { addressOf, casesOf, SAMPLES } from './samples.js';
import { ServerPanel } from './ServerPanel.jsx';
import { TestsPanel } from './TestsPanel.jsx';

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
  const [progress, setProgress] = useState(null);
  const [needTools, setNeedTools] = useState(false);
  const [selected, setSelected] = useState(null);

  useEffect(() => onConnectionChange((state) => {
    setStatus(describeStatus(state));
    setConnected(state.status === 'connected');
    if (state.status === 'connected') {
      setSelected((current) => current ?? (state.account === 'openrouter' ? 'openrouter' : 'wallet'));
    }
  }), []);

  useEffect(() => {
    if (!needTools) return undefined;
    const timer = setTimeout(() => setNeedTools(false), 8000);
    return () => clearTimeout(timer);
  }, [needTools]);
  useEffect(() => {
    if (tools.length > 0) setNeedTools(false);
  }, [tools]);

  function choose(source, action) {
    setSelected(source);
    return attempt(action);
  }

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
    if (tools.length === 0) {
      setNeedTools(true);
      return;
    }
    const parsed = parseCases(cases, tools.map((tool) => tool.name));
    const count = Math.min(10, Math.max(1, Number(repeats) || 1));
    setResults([]);
    setRunning(true);
    try {
      await runCases({
        cases: parsed, tools, repeats: count, askModel, delayMs: requestDelayMs(),
        onRequest: (number, total) => setProgress({
          done: number - 1, total, label: parsed[Math.floor((number - 1) / count)].sentence,
        }),
        onResult: (result) => setResults((previous) => [...previous, result]),
      });
    } finally {
      setRunning(false);
      setProgress(null);
    }
  });

  return (
    <>
      <Navbar />
      {needTools && (
        <Alert title="Tools are not loaded" onClose={() => setNeedTools(false)}>
          The test run needs the list of tools from your MCP server. Check the server address in step 1, click Load tools, then run the tests again.
        </Alert>
      )}
      <main id="top" className="mx-auto flex max-w-5xl flex-col gap-4 px-5 py-8">
        <header>
          <h1 className="text-2xl font-bold">Does the model pick the right tool?</h1>
          <p className="text-muted">Test tool choice against your MCP server. Tools are never executed.</p>
        </header>
          <div className="grid gap-4 md:grid-cols-2 [&>#ai]:self-start">
          <ServerPanel samples={SAMPLES} sample={sample} onSample={chooseSample} address={address}
            onAddress={changeAddress} tools={tools} onLoad={load} />
          <AiPanel status={status} connected={connected} selected={selected} onOpenRouter={() => choose('openrouter', signInOpenRouter)}
            onWallet={() => choose('wallet', connectWallet)} onOpenAI={() => choose('openai', selectOpenAI)} />
        </div>
        <TestsPanel cases={cases} onCases={setCases} repeats={repeats} onRepeats={setRepeats}
          running={running} onRun={run} />
        <ResultsPanel message={message} progress={progress} results={results} />
      </main>
    </>
  );
}
