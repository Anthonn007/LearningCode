import assert from 'node:assert/strict';
import { test } from 'node:test';
import { validateRun, runJavaScript } from './runner.js';

test('acepta únicamente JavaScript no vacío dentro del límite UTF-8', () => {
  assert.deepEqual(validateRun({ language: 'javascript', source: 'console.log(4)' }), { source: 'console.log(4)' });
  for (const body of [null, {}, { language: 'sql', source: 'SELECT 1' },
    { language: 'javascript', source: ' ' }, { language: 'javascript', source: 'ñ'.repeat(8193) }]) {
    assert.equal(validateRun(body), null);
  }
});

test('rechaza imágenes sin un identificador inmutable local', () => {
  assert.throws(() => runJavaScript('console.log(4)', 'node:latest'));
});
