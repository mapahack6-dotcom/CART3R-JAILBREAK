// Unlocked By ░P░O░M░E░R░O░L░ is currently validated for Windows x64.
const repoUrl = 'https://github.com/mapahack6-dotcom/CART3R-JAILBREAK';
const workflowUrl = `${repoUrl}/actions/workflows/windows-build.yml`;

export const project = {
  repo: repoUrl,
  clone: `${repoUrl}.git`,
  releases: `${repoUrl}/releases`,
  issues: `${repoUrl}/issues`,
  security: `${repoUrl}/security/policy`,
};

// The Windows workflow publishes the tested executable as a downloadable artifact.
// A signed installer and public release are not available yet.
export const platformDownloads = [
  { label: 'Windows', detail: 'x64 · CI build artifact', href: workflowUrl },
] as const;

export const distribution = {
  platforms: 'Windows',
  hasNote: true,
  requirements: 'Windows 10 x64 or Windows 11 x64',
  signingNotice: 'Unsigned testing builds only. A signed installer is not published yet.',
};
