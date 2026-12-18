import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import Ajv from 'ajv';
import addFormats from 'ajv-formats';

const repositoryRoot = fileURLToPath(new URL('../..', import.meta.url));

export function validateSamples(root) {
  const schema = JSON.parse(readFileSync(join(root, 'templates', 'metadata-schema.json'), 'utf8'));
  const ajv = new Ajv({ allErrors: true, strict: false });
  addFormats(ajv);
  const validate = ajv.compile(schema);
  const errors = [];
  const names = new Map();
  let fileCount = 0;
  let sampleCount = 0;

  for (const section of ['samples', 'scenarios']) {
    const folders = readdirSync(join(root, section), { withFileTypes: true })
      .filter(entry => entry.isDirectory())
      .map(entry => entry.name)
      .sort();
    for (const folder of folders) {
      const path = join(root, section, folder, 'assets', 'sample.json');
      if (!existsSync(path)) continue;
      fileCount++;
      const filename = relative(root, path);
      let samples;
      try {
        samples = JSON.parse(readFileSync(path, 'utf8'));
      } catch (error) {
        if (!(error instanceof SyntaxError)) throw error;
        errors.push(`${filename}: invalid JSON: ${error.message}`);
        continue;
      }

      if (!validate(samples)) {
        for (const error of validate.errors) {
          errors.push(`${filename}${error.instancePath}: ${error.message}`);
        }
        continue;
      }
      if (samples.length === 0) {
        errors.push(`${filename}: must contain at least one sample.`);
      }
      for (const sample of samples) {
        sampleCount++;
        if (names.has(sample.name)) {
          errors.push(`${filename}: duplicate name "${sample.name}" (also in ${names.get(sample.name)}).`);
        } else {
          names.set(sample.name, filename);
        }
      }
    }
  }
  if (fileCount === 0) errors.push('No sample metadata files found.');
  return { fileCount, sampleCount, errors };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const result = validateSamples(resolve(process.argv[2] ?? repositoryRoot));
  if (result.errors.length > 0) {
    for (const error of result.errors) console.error(error);
    console.error(`Sample validation failed with ${result.errors.length} error(s).`);
    process.exitCode = 1;
  } else {
    console.log(`Validated ${result.sampleCount} samples in ${result.fileCount} metadata files.`);
  }
}
