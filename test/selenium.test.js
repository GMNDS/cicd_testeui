const test = require('node:test');
const assert = require('node:assert/strict');
const { Builder, By, until } = require('selenium-webdriver');

test('selenium-webdriver package is configured', () => {
  assert.equal(typeof Builder, 'function');
  assert.equal(typeof By, 'function');
  assert.equal(typeof until, 'object');
});
