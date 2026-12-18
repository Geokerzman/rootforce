const cookie = 'rootforce-consent';
const motion = 'rootforce-motion';

export function readConsent() {
  try {
    const value = document.cookie.split(/;\s*/).find(item => item.startsWith(cookie + '='))?.slice(cookie.length + 1);
    if (value === 'v1.preferences') return 'preferences';
    if (value === 'v1.necessary') return 'necessary';
  } catch {
    // Browser privacy settings can block cookie access.
  }
  return null;
}

export function forgetMotion() {
  try {
    localStorage.removeItem(motion);
  } catch {
    // Storage may be disabled.
  }
}

export function motionPaused() {
  if (readConsent() !== 'preferences') return false;
  try {
    return localStorage.getItem(motion) === 'off';
  } catch {
    return false;
  }
}

let pageMotion;

export function rememberMotion(paused) {
  pageMotion = paused;
  if (readConsent() !== 'preferences') return;
  try {
    localStorage.setItem(motion, paused ? 'off' : 'on');
  } catch {
    // The control still works for the current page.
  }
}

export function saveConsent(choice) {
  if (choice === 'necessary') forgetMotion();
  try {
    const secure = location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${cookie}=v1.${choice}; Path=/; Max-Age=15552000; SameSite=Lax${secure}`;
  } catch {
    return false;
  }
  if (readConsent() !== choice) return false;
  if (choice === 'preferences' && pageMotion !== undefined) rememberMotion(pageMotion);
  return true;
}
