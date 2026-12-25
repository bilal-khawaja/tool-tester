/** Parse and check the test cases the user typed. */

export function parseCases(text, toolNames) {
  const cases = JSON.parse(text);
  if (!Array.isArray(cases) || cases.length === 0) throw new Error('Test cases must be a non-empty list');
  cases.forEach((testCase, index) => {
    const where = `Case ${index + 1}`;
    if (typeof testCase?.sentence !== 'string' || !testCase.sentence.trim()) {
      throw new Error(`${where}: "sentence" is missing`);
    }
    const tool = testCase.expected?.tool;
    if (tool === undefined) throw new Error(`${where}: "expected.tool" is missing (use null for no tool)`);
    if (tool !== null && !toolNames.includes(tool)) throw new Error(`${where}: server has no tool "${tool}"`);
  });
  return cases;
}
