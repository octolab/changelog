// Check the generated twins before packaging the site, including on pull requests.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const read = (file) => JSON.parse(readFileSync(join(process.argv[2], file), 'utf8'));
const feed = read('index.json');
assert.equal(feed.document, 'changelog');
for (const project of feed.projects) {
  const summary = read(`${project.page}index.json`);
  assert.equal(summary.project.name, project.name);
  if (feed.$schema) {
    assert.ok(summary.$schema && summary.stop_if?.some((rule) => rule.id === 'announcement-is-not-a-channel'));
    assert.equal(summary.prose.origin, 'maker');
  }
  for (const item of summary.items) {
    const note = read(`${project.page}${item.record}`);
    assert.equal(note.id, item.id);
    assert.equal(note.tag, item.tag);
    assert.equal(note.project.name, project.name);
    assert.equal(note.published_at, item.published_at);
    assert.ok(!note.plan);
  }
}
