import { useCallback, useEffect, useState } from 'react';

const SCRIPT_ID = 'google-translate-script';
const CONTAINER_ID = 'google_translate_element';
const STORAGE_KEY = 'ep_lang';
const SOURCE_LANG = 'en';

function setGoogTransCookie(targetCode) {
  const value = targetCode === SOURCE_LANG ? '' : `/${SOURCE_LANG}/${targetCode}`;
  const host = window.location.hostname;
  // Clear/set on every plausible domain scope so it sticks across reloads.
  document.cookie = `googtrans=${value};path=/`;
  document.cookie = `googtrans=${value};path=/;domain=${host}`;
  document.cookie = `googtrans=${value};path=/;domain=.${host}`;
}

/**
 * Loads the Google Translate widget once, keeps it hidden, and exposes a
 * simple `changeLanguage(code)` API so any component can drive translation
 * for the *entire* rendered page (every section counts as "translated",
 * since this is a single-page site where each section acts like a page).
 */
export default function useGoogleTranslate() {
  const [ready, setReady] = useState(false);
  const [current, setCurrent] = useState(
    () => localStorage.getItem(STORAGE_KEY) || SOURCE_LANG
  );

  useEffect(() => {
    if (!document.getElementById(CONTAINER_ID)) {
      const div = document.createElement('div');
      div.id = CONTAINER_ID;
      div.style.display = 'none';
      document.body.appendChild(div);
    }

    if (document.getElementById(SCRIPT_ID)) {
      if (window.google?.translate) setReady(true);
      return;
    }

    window.googleTranslateElementInit = () => {
      // eslint-disable-next-line no-new
      new window.google.translate.TranslateElement(
        {
          pageLanguage: SOURCE_LANG,
          autoDisplay: false,
        },
        CONTAINER_ID
      );
      setReady(true);
    };

    const script = document.createElement('script');
    script.id = SCRIPT_ID;
    script.async = true;
    script.src =
      'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    document.body.appendChild(script);
  }, []);

  const changeLanguage = useCallback((code) => {
    setGoogTransCookie(code);
    localStorage.setItem(STORAGE_KEY, code);
    setCurrent(code);
    // A full reload is the most reliable way to get Google Translate to
    // re-render every section cleanly (it reads the cookie on load), and it
    // sidesteps the DOM-mutation races that can otherwise happen while
    // React's animations/reveals are still running on the page.
    window.location.reload();
  }, []);

  return { ready, current, changeLanguage };
}
