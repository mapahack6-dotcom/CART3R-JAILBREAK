import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

// This fork publishes no PandaCode releases. Until its first signed release, the
// only supported download path is the Windows x64 CI artifact.
test('the website and README advertise only the supported Unlocked Windows build', async () => {
  const site = await readFile(new URL('../website/src/lib/distribution.ts', import.meta.url), 'utf8');
  const readme = await readFile(new URL('../README.md', import.meta.url), 'utf8');
  const workflow = await readFile(new URL('../.github/workflows/windows-build.yml', import.meta.url), 'utf8');
  assert.match(site, /mapahack6-dotcom\/CART3R-JAILBREAK/);
  assert.match(site, /Windows.*x64/);
  assert.match(site, /windows-build\.yml/);
  assert.match(readme, /Windows x64 executable is being validated/);
  assert.match(readme, /Unlocked releases/);
  assert.match(workflow, /runs-on: windows-latest/);
  assert.match(workflow, /Unlocked-By-POMEROL-Windows-x64/);
  assert.match(workflow, /Unlocked-By-POMEROL-Screenshot-Windows-x64/);
  assert.match(workflow, /Unlocked-By-POMEROL-Windows\.png/);
  assert.doesNotMatch(site + readme, /PandaCode-(?:macOS|Windows|Linux)/);
});
