import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { publicContent, publicText } from '../scripts/public-content.mjs';
import { internalNotes } from './internal-notes.mjs';

const contentFiles = readdirSync('src/content').filter(name => name.endsWith('.json'));
const published = file => publicContent(JSON.parse(readFileSync(`src/content/${file}`, 'utf8')));

test('authoring TODO notes are removed and the real text stays', () => {
  assert.equal(publicText('TODO [VERIFY METRIC]'), '');
  assert.equal(publicText('TODO [MEDIA]: add a redacted screenshot; none found.'), '');
  assert.equal(
    publicText('Dated run: 57 tests. TODO [VERIFY METRIC]: confirm the source run. Other limits stay.'),
    'Dated run: 57 tests. Other limits stay.',
  );
  assert.equal(publicText('Python tooling; TODO [VERIFY]: name the libraries.'), 'Python tooling.');
  assert.equal(publicText('No notes here.'), 'No notes here.');
  assert.deepEqual(publicContent(['Step one', 'TODO [VERIFY]: step two']), ['Step one']);
});

test('no content file publishes a TODO marker or internal review wording', () => {
  for (const file of contentFiles) {
    assert.doesNotMatch(JSON.stringify(published(file)), internalNotes, file);
  }
});

test('removing notes never empties a section every project page shows', () => {
  const studies = published('case-studies.json');
  const engineering = published('engineering.json');
  for (const [slug, study] of Object.entries(studies)) {
    for (const field of ['overview', 'problem', 'solution', 'development', 'results', 'measurement']) assert.ok(study[field], `${slug} ${field}`);
    assert.ok(study.architecture.length, `${slug} architecture`);
    assert.ok(study.attribution.diego, `${slug} attribution`);
    assert.ok(engineering[slug].evidenceNote, `${slug} limitations`);
  }
});
