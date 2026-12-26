import { describeCalls } from '../core/compare.js';
import { Progress } from './components/progress.jsx';
import { ScrollArea } from './components/scroll-area.jsx';
import {
  Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow,
} from './components/table.jsx';
import { Panel } from './Panel.jsx';

function ResultRow({ result: { testCase, passed, runs, failures, errors } }) {
  const { tool, arguments: args = {} } = testCase.expected;
  const problems = [...failures, ...errors.map((message) => `error: ${message}`)];
  return (
    <TableRow>
      <TableCell>{testCase.sentence}</TableCell>
      <TableCell>{describeCalls(tool === null ? [] : [{ name: tool, arguments: args }])}</TableCell>
      <TableCell className={`whitespace-nowrap ${passed === runs ? 'text-success' : 'text-danger'}`}>
        {passed} of {runs}
      </TableCell>
      <TableCell>{[...new Set(problems)].join('; ')}</TableCell>
    </TableRow>
  );
}

export function ResultsPanel({ message, progress, results }) {
  const passed = results.reduce((sum, result) => sum + result.passed, 0);
  const runs = results.reduce((sum, result) => sum + result.runs, 0);
  return (
    <Panel id="report" step="4" title="Results">
      {progress && <Progress {...progress} />}
      <p role="status" className="break-words text-sm text-accent">{message}</p>
      <ScrollArea className="rounded-lg border border-border" viewportClassName="max-h-[36rem]">
        <Table className="min-w-[40rem]">
          {results.length === 0 && <TableCaption className="pb-3">Run tests to see results.</TableCaption>}
          <TableHeader>
            <TableRow>
              <TableHead>Sentence</TableHead>
              <TableHead>Expected</TableHead>
              <TableHead>Passed</TableHead>
              <TableHead>Got instead</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>{results.map((result, index) => <ResultRow key={index} result={result} />)}</TableBody>
          {results.length > 0 && (
            <TableFooter>
              <TableRow>
                <TableCell colSpan={2}>Total</TableCell>
                <TableCell className="whitespace-nowrap">{passed} of {runs}</TableCell>
                <TableCell />
              </TableRow>
            </TableFooter>
          )}
        </Table>
      </ScrollArea>
    </Panel>
  );
}
