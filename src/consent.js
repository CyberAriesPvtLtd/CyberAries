// Cookie choice and the tracking tools behind it. Nothing here loads until the
// visitor accepts. Rejecting later removes the cookies and reloads the page,
// because a script that is already running cannot be unloaded.
const KEY = 'cyberaries-cookie-choice';
const OPEN_EVENT = 'cyberaries:cookie-settings';

const GA_ID = 'G-TJHJ0FVZT8';
const CLARITY_ID = 'vup8vkrdm8';
const LINKEDIN_ID = '9736505';

let loaded = false;

export const getChoice = () => {
  try {
    const value = window.localStorage.getItem(KEY);
    return value === 'accepted' || value === 'rejected' ? value : null;
  } catch {
    return null;
  }
};

const addScript = (src) => {
  const script = document.createElement('script');
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
};

export const loadTracking = () => {
  if (loaded) return;
  loaded = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);
  addScript(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`);

  window.clarity = window.clarity || function clarity() {
    (window.clarity.q = window.clarity.q || []).push(arguments);
  };
  addScript(`https://www.clarity.ms/tag/${CLARITY_ID}`);

  window._linkedin_partner_id = LINKEDIN_ID;
  window._linkedin_data_partner_ids = [LINKEDIN_ID];
  window.lintrk = window.lintrk || function lintrk(a, b) { window.lintrk.q.push([a, b]); };
  window.lintrk.q = window.lintrk.q || [];
  addScript('https://snap.licdn.com/li.lms-analytics/insight.min.js');
};

const clearTrackingCookies = () => {
  const { hostname } = window.location;
  const domains = ['', hostname, `.${hostname}`, `.${hostname.split('.').slice(-2).join('.')}`];
  document.cookie.split(';')
    .map((pair) => pair.split('=')[0].trim())
    .filter((name) => /^(_ga|_gid|_gat|_cl|li_|_li|ln_)/.test(name))
    .forEach((name) => domains.forEach((domain) => {
      document.cookie = `${name}=; Max-Age=0; path=/${domain && `; domain=${domain}`}`;
    }));
};

export const saveChoice = (choice) => {
  try {
    window.localStorage.setItem(KEY, choice);
  } catch {
    // Storage is blocked. The choice still applies to this page view.
  }
  if (choice === 'accepted') {
    loadTracking();
  } else {
    clearTrackingCookies();
    if (loaded) window.location.reload();
  }
};

export const openCookieSettings = () => window.dispatchEvent(new Event(OPEN_EVENT));

export const onOpenCookieSettings = (listener) => {
  window.addEventListener(OPEN_EVENT, listener);
  return () => window.removeEventListener(OPEN_EVENT, listener);
};
