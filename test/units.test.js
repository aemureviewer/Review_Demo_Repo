import test from 'node:test';
import assert from 'node:assert/strict';
import { milesToFeet, fahrenheitToCelsius } from '../src/units.js';

test('one mile is 5280 feet', () => {
  assert.equal(milesToFeet(1), 5280);
});

test('freezing is zero', () => {
  assert.equal(fahrenheitToCelsius(32), 0);
});

test('boiling is one hundred', () => {
  assert.equal(fahrenheitToCelsius(212), 100);
});
