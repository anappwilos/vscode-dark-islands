import { existsSync, readFileSync } from 'node:fs';

const manifest = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const recommendedSettings = JSON.parse(readFileSync(new URL('../settings.json', import.meta.url), 'utf8'));
delete recommendedSettings['// Islands Dark Settings v0.0.2'];

const failures = [];

function requireFile(path, label = path) {
  if (!existsSync(new URL(`../${path}`, import.meta.url))) {
    failures.push(`Missing ${label}: ${path}`);
  }
}

if (manifest.icon) {
  requireFile(manifest.icon, 'extension icon');
}

if (manifest.main) {
  requireFile(manifest.main.replace(/^\.\//, ''), 'extension entrypoint');
}

for (const theme of manifest.contributes?.themes ?? []) {
  requireFile(theme.path.replace(/^\.\//, ''), `theme '${theme.label}'`);
}

const defaults = manifest.contributes?.configurationDefaults ?? {};
if (defaults['workbench.colorTheme'] !== 'Islands Dark') {
  failures.push('configurationDefaults.workbench.colorTheme must default to Islands Dark');
}

if (!defaults['custom-ui-style.stylesheet']) {
  failures.push('configurationDefaults must include the Custom UI Style stylesheet');
}

if (JSON.stringify(defaults) !== JSON.stringify(recommendedSettings)) {
  failures.push('configurationDefaults must stay in sync with settings.json');
}

if (failures.length > 0) {
  console.error('Extension validation failed:');
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log('Extension manifest validation passed.');
