import { call, preview, webMode } from './bridge';
import { icon } from './dom';
import { APP_FULL_NAME } from './brand';

export const PROJECT_LINKS = {
  repository: 'https://github.com/mapahack6-dotcom/CART3R-JAILBREAK',
  issues: 'https://github.com/mapahack6-dotcom/CART3R-JAILBREAK/issues',
  license: 'https://github.com/mapahack6-dotcom/CART3R-JAILBREAK/blob/main/LICENSE',
  notices: 'https://github.com/mapahack6-dotcom/CART3R-JAILBREAK/blob/main/THIRD_PARTY_NOTICES.md',
  releases: 'https://github.com/mapahack6-dotcom/CART3R-JAILBREAK/releases',
} as const;

const link = (label: string, url: string) =>
  `<button type="button" class="secondary-button" data-action="open-url" data-url="${url}">${label}${icon('forward')}</button>`;

export function aboutSettingsHtml(): string {
  return `<div class="settings-group settings-about" aria-labelledby="settings-about-heading">
    <div class="setting-row"><div><strong id="settings-about-heading">About ${APP_FULL_NAME}</strong><small class="settings-about-version">Version …</small></div></div>
    <div class="setting-row"><div><strong>Created by</strong><small>░P░O░M░E░R░O░L░</small></div></div>
    <div class="setting-row"><div><strong>Upstream attribution</strong><small>This desktop application is based on PandaCode.</small></div><div class="settings-row-actions">${link('PandaCode upstream', 'https://github.com/aicodeking/pandacode')}</div></div>
    <div class="setting-row"><div><strong>License</strong><small>Open source. No account or telemetry.</small></div><div class="settings-row-actions">${link('License', PROJECT_LINKS.license)}<button type="button" class="secondary-button" data-about-notices>Third-party notices${icon('forward')}</button></div></div>
    <div class="setting-row"><div><strong>Source code</strong><small>Project repository and issue tracking.</small></div><div class="settings-row-actions">${link('GitHub repository', PROJECT_LINKS.repository)}${link('Issues', PROJECT_LINKS.issues)}</div></div>
  </div>`;
}

async function appVersion(): Promise<string> {
  if (preview) return 'Preview';
  if (webMode) return call<string>('app_version');
  return (await import('@tauri-apps/api/app')).getVersion();
}

export function mountAboutSettings(host: HTMLElement): () => void {
  const version = host.querySelector<HTMLElement>('.settings-about-version');
  let disposed = false;
  const notices = host.querySelector<HTMLButtonElement>('[data-about-notices]');
  notices?.addEventListener('click', openNotices);
  if (version) appVersion().then(value => { if (!disposed) version.textContent = `Version ${value}`; })
    .catch(() => { if (!disposed) version.textContent = 'Version unavailable'; });
  return () => { disposed = true; notices?.removeEventListener('click', openNotices); };
}

function openNotices(): void {
  const online = () => call('open_external_url', { url: PROJECT_LINKS.notices });
  void (preview || webMode ? online() : call('open_third_party_notices').catch(error => {
    console.error('Could not open bundled third-party notices', error);
    return online();
  })).catch(error => console.error('Could not open third-party notices', error));
}
