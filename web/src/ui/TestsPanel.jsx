import { Button, Input, TextArea } from '@heroui/react';
import { Panel } from './Panel.jsx';

export function TestsPanel({ cases, onCases, repeats, onRepeats, running, onRun }) {
  return (
    <Panel id="tests" step="3" title="Test cases">
      <TextArea aria-label="Test cases (JSON)" className="code w-full font-mono text-xs" rows={14} spellCheck={false}
        value={cases} onChange={(event) => onCases(event.target.value)} />
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-sm text-muted">Runs per case</span>
        <Input aria-label="Runs per case" type="number" min={1} max={10} className="compact w-14 text-center" value={repeats}
          onChange={(event) => onRepeats(event.target.value)} />
        <Button size="sm" className="ml-auto" isDisabled={running} onPress={onRun}>Run tests</Button>
      </div>
    </Panel>
  );
}
