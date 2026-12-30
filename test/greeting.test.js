import test from 'node:test';
import assert from 'node:assert/strict';
import { greeting } from '../src/greeting.js';

test('greets by name', () => {
  assert.equal(greeting('Sam'), 'Hello, Sam!');
});

test('greets without a name', () => {
  assert.equal(greeting(''), 'Hello, there!');
});

test('can shout', () => {
  assert.equal(greeting('Sam', true), 'HELLO, SAM!');
});
