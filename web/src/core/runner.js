/** Run every case several times. `askModel` is passed in so this can be tested without an AI account. */
import { describeCalls, matches } from './compare.js';

export async function runCases({ cases, tools, repeats, askModel, onResult, onRequest, delayMs = 0 }) {
  const results = [];
  let requests = 0;
  for (const testCase of cases) {
    const result = { testCase, passed: 0, runs: repeats, failures: [], errors: [] };
    for (let run = 0; run < repeats; run += 1) {
      if (delayMs && requests > 0) await new Promise((resolve) => setTimeout(resolve, delayMs));
      requests += 1;
      onRequest?.(requests, cases.length * repeats);
      try {
        const calls = await askModel(testCase.sentence, tools);
        if (matches(testCase.expected, calls)) result.passed += 1;
        else result.failures.push(describeCalls(calls));
      } catch (error) {
        result.errors.push(error.message);
      }
    }
    results.push(result);
    onResult?.(result);
  }
  return results;
}
