import assert from 'node:assert/strict';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { validateSamples } from './validate-samples.mjs';

const schemaPath = fileURLToPath(new URL('../../templates/metadata-schema.json', import.meta.url));
const template = JSON.parse(readFileSync(new URL('../../samples/sample-metadatatemplate.json', import.meta.url), 'utf8'));

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'ace-sample-validation-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  for (const folder of ['samples', 'scenarios', 'templates']) {
    mkdirSync(join(root, folder));
  }
  copyFileSync(schemaPath, join(root, 'templates', 'metadata-schema.json'));
  return root;
}

function writeSample(root, section, folder, samples = structuredClone(template)) {
  const path = join(root, section, folder, 'assets', 'sample.json');
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, JSON.stringify(samples));
  return path;
}

test('validates samples and scenarios without requiring changed-file API results', t => {
  const root = fixture(t);
  writeSample(root, 'samples', 'first');
  const second = structuredClone(template);
  second[0].name += '-second';
  writeSample(root, 'scenarios', 'second', second);
  assert.deepEqual(validateSamples(root), { fileCount: 2, sampleCount: 2, errors: [] });
});

test('reports malformed JSON and schema errors together and exits unsuccessfully', t => {
  const root = fixture(t);
  writeFileSync(writeSample(root, 'samples', 'broken-json'), '[');
  const invalid = structuredClone(template);
  delete invalid[0].title;
  invalid[0].creationDateTime = '2026-02-30';
  writeSample(root, 'scenarios', 'broken-schema', invalid);
  const result = validateSamples(root);
  assert.equal(result.fileCount, 2);
  assert.match(result.errors.join('\n'), /broken-json.*invalid JSON/);
  assert.match(result.errors.join('\n'), /required property 'title'/);
  assert.match(result.errors.join('\n'), /creationDateTime.*format "date"/);

  const cli = spawnSync(process.execPath, [fileURLToPath(new URL('./validate-samples.mjs', import.meta.url)), root], { encoding: 'utf8' });
  assert.equal(cli.status, 1);
  assert.match(cli.stderr, /Sample validation failed/);
  assert.equal(cli.stdout, '');
});

for (const field of ['authors', 'thumbnails', 'references']) {
  test(`validates subsequent ${field} entries, not only the first`, t => {
    const root = fixture(t);
    const invalid = structuredClone(template);
    invalid[0][field].push({});
    writeSample(root, 'samples', 'second-entry', invalid);
    assert.match(validateSamples(root).errors.join('\n'), new RegExp(`/${field}/1:.*required property`));
  });
}

test('rejects duplicate names across sample and scenario files', t => {
  const root = fixture(t);
  writeSample(root, 'samples', 'first');
  writeSample(root, 'scenarios', 'second');
  assert.match(validateSamples(root).errors.join('\n'), /duplicate name.*also in/);
});

test('rejects empty metadata arrays and an empty catalog', t => {
  const root = fixture(t);
  assert.deepEqual(validateSamples(root).errors, ['No sample metadata files found.']);
  writeSample(root, 'samples', 'empty', []);
  assert.match(validateSamples(root).errors.join('\n'), /must contain at least one sample/);
});
