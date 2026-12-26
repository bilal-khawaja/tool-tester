import { Button, Input } from '@heroui/react';
import { CodeEditor } from './components/code-editor.jsx';
import { Panel } from './Panel.jsx';

export function TestsPanel({ cases, onCases, repeats, onRepeats, running, onRun }) {
  return (
    <Panel id="tests" step="3" title="Test cases">
      <CodeEditor label="Test cases (JSON)" filename="test-cases.json" value={cases} onChange={onCases} />
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-sm text-muted">Runs per case</span>
        <Input aria-label="Runs per case" type="number" min={1} max={10} className="compact w-14 text-center" value={repeats}
          onChange={(event) => onRepeats(event.target.value)} />
        <Button size="sm" className="ml-auto" isDisabled={running} onPress={onRun}>Run tests</Button>
      </div>
    </Panel>
  );
}
