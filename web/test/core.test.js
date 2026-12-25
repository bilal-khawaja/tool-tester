import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseCases } from '../src/core/cases.js';
import { matches } from '../src/core/compare.js';
import { runCases } from '../src/core/runner.js';

const call = (name, args = {}) => ({ id: '1', name, arguments: args });
const expected = { tool: 'check_order', arguments: { order_id: 12 } };

test('passes on the same tool and arguments, extras allowed', () => {
  assert.equal(matches(expected, [call('check_order', { order_id: 12, note: 'x' })]), true);
});

test('fails on wrong tool, wrong type, or an extra call', () => {
  assert.equal(matches(expected, [call('request_refund', { order_id: 12 })]), false);
  assert.equal(matches(expected, [call('check_order', { order_id: '12' })]), false);
  assert.equal(matches(expected, [call('check_order', { order_id: 12 }), call('request_refund')]), false);
});

test('ignores letter case in text arguments, including nested ones', () => {
  const wanted = { tool: 'search', arguments: { query: 'Red Shoes', tags: ['SALE'] } };
  assert.equal(matches(wanted, [call('search', { query: 'red shoes', tags: ['sale'] })]), true);
  assert.equal(matches(wanted, [call('search', { query: 'red shoe', tags: ['sale'] })]), false);
});

test('tool null means no call', () => {
  assert.equal(matches({ tool: null }, []), true);
  assert.equal(matches({ tool: null }, [call('search_faq')]), false);
});

test('rejects a case that names an unknown tool', () => {
  assert.throws(() => parseCases('[{"sentence":"hi","expected":{"tool":"nope"}}]', ['check_order']), /no tool/);
});

test('counts passes, failures and errors', async () => {
  const replies = [[call('check_order', { order_id: 12 })], [], new Error('rate limit')];
  const [result] = await runCases({
    cases: [{ sentence: 'where is order 12?', expected }],
    tools: [],
    repeats: 3,
    askModel: async () => {
      const reply = replies.shift();
      if (reply instanceof Error) throw reply;
      return reply;
    },
  });
  assert.equal(result.passed, 1);
  assert.deepEqual(result.failures, ['no tool']);
  assert.deepEqual(result.errors, ['rate limit']);
});
