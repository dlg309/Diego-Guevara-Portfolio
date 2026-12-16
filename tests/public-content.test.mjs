import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { publicContent, publicText } from '../scripts/public-content.mjs';

test('authoring TODO notes become public wording and keep the real text', () => {
  assert.equal(publicText('TODO [VERIFY METRIC]'), 'Metric pending verification');
  assert.equal(publicText('TODO [MEDIA]: add a redacted screenshot; none found.'), 'Media pending.');
  assert.equal(
    publicText('Dated run: 57 tests. TODO [VERIFY METRIC]: confirm the source run. Other limits stay.'),
    'Dated run: 57 tests. Metric pending verification. Other limits stay.',
  );
  assert.equal(publicText('Python tooling; TODO [VERIFY]: name the libraries.'), 'Python tooling; pending confirmation.');
  assert.equal(publicText('No notes here.'), 'No notes here.');
});

test('no content file publishes a TODO marker after rewriting', () => {
  for (const file of readdirSync('src/content').filter(name => name.endsWith('.json'))) {
    const rewritten = JSON.stringify(publicContent(JSON.parse(readFileSync(`src/content/${file}`, 'utf8'))));
    assert.doesNotMatch(rewritten, /TODO/, file);
  }
});
