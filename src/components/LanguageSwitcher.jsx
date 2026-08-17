import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Languages, Search } from 'lucide-react';
import useGoogleTranslate from '../hooks/useGoogleTranslate';

// A broad spread of languages (Google Translate supports 100+; this list
// covers the ones people actually search for). code = Google Translate code.
const LANGUAGES = [
  { code: 'en', name: 'English', native: 'English' },
  { code: 'id', name: 'Indonesian', native: 'Bahasa Indonesia' },
  { code: 'ms', name: 'Malay', native: 'Bahasa Melayu' },
  { code: 'jv', name: 'Javanese', native: 'Basa Jawa' },
  { code: 'su', name: 'Sundanese', native: 'Basa Sunda' },
  { code: 'zh-CN', name: 'Chinese (Simplified)', native: '简体中文' },
  { code: 'zh-TW', name: 'Chinese (Traditional)', native: '繁體中文' },
  { code: 'ja', name: 'Japanese', native: '日本語' },
  { code: 'ko', name: 'Korean', native: '한국어' },
  { code: 'th', name: 'Thai', native: 'ภาษาไทย' },
  { code: 'vi', name: 'Vietnamese', native: 'Tiếng Việt' },
  { code: 'tl', name: 'Filipino', native: 'Filipino' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी' },
  { code: 'bn', name: 'Bengali', native: 'বাংলা' },
  { code: 'ur', name: 'Urdu', native: 'اردو' },
  { code: 'ta', name: 'Tamil', native: 'தமிழ்' },
  { code: 'te', name: 'Telugu', native: 'తెలుగు' },
  { code: 'ar', name: 'Arabic', native: 'العربية' },
  { code: 'fa', name: 'Persian', native: 'فارسی' },
  { code: 'he', name: 'Hebrew', native: 'עברית' },
  { code: 'tr', name: 'Turkish', native: 'Türkçe' },
  { code: 'ru', name: 'Russian', native: 'Русский' },
  { code: 'uk', name: 'Ukrainian', native: 'Українська' },
  { code: 'pl', name: 'Polish', native: 'Polski' },
  { code: 'nl', name: 'Dutch', native: 'Nederlands' },
  { code: 'de', name: 'German', native: 'Deutsch' },
  { code: 'fr', name: 'French', native: 'Français' },
  { code: 'es', name: 'Spanish', native: 'Español' },
  { code: 'pt', name: 'Portuguese', native: 'Português' },
  { code: 'it', name: 'Italian', native: 'Italiano' },
  { code: 'el', name: 'Greek', native: 'Ελληνικά' },
  { code: 'sv', name: 'Swedish', native: 'Svenska' },
  { code: 'no', name: 'Norwegian', native: 'Norsk' },
  { code: 'da', name: 'Danish', native: 'Dansk' },
  { code: 'fi', name: 'Finnish', native: 'Suomi' },
  { code: 'cs', name: 'Czech', native: 'Čeština' },
  { code: 'ro', name: 'Romanian', native: 'Română' },
  { code: 'hu', name: 'Hungarian', native: 'Magyar' },
  { code: 'sw', name: 'Swahili', native: 'Kiswahili' },
  { code: 'ha', name: 'Hausa', native: 'Hausa' },
  { code: 'am', name: 'Amharic', native: 'አማርኛ' },
  { code: 'my', name: 'Burmese', native: 'မြန်မာ' },
  { code: 'km', name: 'Khmer', native: 'ខ្មែរ' },
  { code: 'lo', name: 'Lao', native: 'ລາວ' },
];

export default function LanguageSwitcher({ className = '' }) {
  const { changeLanguage, current } = useGoogleTranslate();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const wrapRef = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return LANGUAGES;
    return LANGUAGES.filter(
      (l) =>
        l.name.toLowerCase().includes(q) || l.native.toLowerCase().includes(q)
    );
  }, [query]);

  const currentLang =
    LANGUAGES.find((l) => l.code === current) || LANGUAGES[0];

  const handleSelect = (lang) => {
    setOpen(false);
    setQuery('');
    if (lang.code !== current) changeLanguage(lang.code);
  };

  return (
    <div className={`notranslate relative ${className}`} ref={wrapRef}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="neo-sm neo-hover inline-flex h-10 items-center gap-1.5 rounded-xl bg-panel px-3 text-[13px] font-bold text-ink"
        aria-label="Change language"
        aria-expanded={open}
      >
        <Languages className="h-4 w-4" />
        <span>{currentLang.code.toUpperCase()}</span>
      </button>

      {open && (
        <div className="neo absolute right-0 top-[calc(100%+10px)] z-[70] w-72 rounded-xl bg-panel p-3">
          <div className="neo-sm mb-2 flex items-center gap-2 rounded-lg bg-bg-soft px-3 py-2">
            <Search className="h-4 w-4 shrink-0 text-ink/50" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search language..."
              className="w-full bg-transparent text-[13.5px] font-medium text-ink placeholder:text-ink/40 focus:outline-none"
            />
          </div>

          <div className="max-h-64 overflow-y-auto pr-1">
            {filtered.length === 0 && (
              <p className="px-2 py-3 text-center text-[13px] text-ink/50">
                No language found
              </p>
            )}
            {filtered.map((lang) => (
              <button
                type="button"
                key={lang.code}
                onClick={() => handleSelect(lang)}
                className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-[13.5px] font-semibold transition-colors hover:bg-sky/40 ${
                  lang.code === current ? 'bg-sky/30' : ''
                }`}
              >
                <span className="truncate">
                  {lang.native}
                  {lang.native !== lang.name && (
                    <span className="ml-1.5 text-[11.5px] font-medium text-ink/50">
                      {lang.name}
                    </span>
                  )}
                </span>
                {lang.code === current && (
                  <Check className="h-4 w-4 shrink-0 text-blue" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
