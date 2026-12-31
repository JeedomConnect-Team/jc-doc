import React from 'react';
import { t } from '@site/src/i18n';

// Fichiers de la dernière version publiée sur GitHub. Un système dont le fichier n'est pas encore publié
// s'affiche « Bientôt disponible », et devient téléchargeable tout seul à la publication.
const API = 'https://api.github.com/repos/JeedomConnect-Team/JeedomConnect/releases/latest';
const CACHE = 'jc-release', CACHE_MS = 10 * 60 * 1000;

export const RELEASES = 'https://github.com/JeedomConnect-Team/JeedomConnect/releases';

const FILES = {
  arm64: /^JC_.+-arm64-v8a-release\.apk$/,
  arm32: /^JC_.+-armeabi-v7a-release\.apk$/,
  x64: /^JC_.+-x86_64-release\.apk$/,
  universal: /^JC_.+-universal-release\.apk$/,
  windows: /^JeeConnect-.+-windows-x64\.exe$/,
  macos: /^JeeConnect-.+-macos-universal\.(dmg|zip)$/,
  deb: /^JeeConnect-.+-linux-x64\.deb$/,
  targz: /^JeeConnect-.+-linux-x64\.tar\.gz$/,
  debPi: /^JeeConnect-.+-linux-arm64\.deb$/,
  targzPi: /^JeeConnect-.+-linux-arm64\.tar\.gz$/,
  sums: /^SHA256SUMS\.txt$/,
};

const buildOf = (name) => Number(/-(\d+)-/.exec(name)?.[1] ?? 0);

function read(json) {
  const files = {};
  for (const [key, pattern] of Object.entries(FILES)) {
    const found = json.assets.filter((a) => pattern.test(a.name)).sort((a, b) => buildOf(b.name) - buildOf(a.name))[0];
    if (found) files[key] = { name: found.name, url: found.browser_download_url, size: found.size };
  }
  return { version: json.tag_name.replace(/^v/, ''), date: json.published_at, files };
}

function readCache() {
  try {
    const { time, release } = JSON.parse(sessionStorage.getItem(CACHE));
    return Date.now() - time < CACHE_MS ? release : null;
  } catch {
    return null;
  }
}

/** `{ status: 'loading' | 'ready' | 'failed', version, date, files }` */
export function useRelease() {
  const [release, setRelease] = React.useState({ status: 'loading', files: {} });
  React.useEffect(() => {
    let isGone = false;
    const show = (value) => !isGone && setRelease(value);
    const cached = readCache();
    if (cached) {
      show({ status: 'ready', ...cached });
    } else {
      fetch(API)
        .then((answer) => (answer.ok ? answer.json() : Promise.reject(answer.status)))
        .then((json) => {
          const value = read(json);
          try {
            sessionStorage.setItem(CACHE, JSON.stringify({ time: Date.now(), release: value }));
          } catch {
            // stockage refusé par le navigateur : relu à la prochaine visite
          }
          show({ status: 'ready', ...value });
        })
        .catch(() => show({ status: 'failed', files: {} }));
    }
    return () => {
      isGone = true;
    };
  }, []);
  return release;
}

/** `android`, `ios`, `windows`, `macos`, `linux`, ou null (inconnu, ou page pas encore affichée) */
export function useSystem() {
  const [system, setSystem] = React.useState(null);
  React.useEffect(() => {
    const agent = navigator.userAgent;
    if (/android/i.test(agent)) setSystem('android');
    // un iPad se présente comme un Mac
    else if (/iphone|ipad|ipod/i.test(agent) || (/macintosh/i.test(agent) && navigator.maxTouchPoints > 1)) setSystem('ios');
    else if (/windows/i.test(agent)) setSystem('windows');
    else if (/macintosh/i.test(agent)) setSystem('macos');
    else if (/linux/i.test(agent) && !/cros/i.test(agent)) setSystem('linux');
  }, []);
  return system;
}

/** Linux sur un processeur ARM, quand le navigateur le dit : beaucoup de Raspberry Pi se présentent comme un PC */
export function useIsArm() {
  const [isArm, setArm] = React.useState(false);
  React.useEffect(() => setArm(/aarch64|arm/i.test(navigator.userAgent)), []);
  return isArm;
}

export const sizeText = (bytes) => t('{size} Mo', { size: Math.round(bytes / 1024 / 1024) });

/** `locale` : langue du site, « fr » ou « en » */
export const dateText = (date, locale) =>
  new Date(date).toLocaleDateString(locale === 'fr' ? 'fr-FR' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' });
