import { Link } from 'react-router-dom';
import logoMono from '../assets/logo-mono.svg';

const SocialIcon = ({ path, viewBox = '0 0 24 24' }) => (
  <svg viewBox={viewBox} className="h-4 w-4" fill="currentColor">
    <path d={path} />
  </svg>
);

const ICONS = {
  instagram:
    'M12 2.2c3.2 0 3.58.01 4.85.07 1.17.05 1.97.24 2.43.4a4.9 4.9 0 0 1 1.77 1.15 4.9 4.9 0 0 1 1.15 1.77c.16.46.35 1.26.4 2.43.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.24 1.97-.4 2.43a4.9 4.9 0 0 1-1.15 1.77 4.9 4.9 0 0 1-1.77 1.15c-.46.16-1.26.35-2.43.4-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.97-.24-2.43-.4a4.9 4.9 0 0 1-1.77-1.15 4.9 4.9 0 0 1-1.15-1.77c-.16-.46-.35-1.26-.4-2.43C2.21 15.58 2.2 15.2 2.2 12s.01-3.58.07-4.85c.05-1.17.24-1.97.4-2.43a4.9 4.9 0 0 1 1.15-1.77A4.9 4.9 0 0 1 5.6 1.8c.46-.16 1.26-.35 2.43-.4C9.3 1.34 9.68 1.33 12 1.33Zm0 3.13a5.54 5.54 0 1 0 0 11.08 5.54 5.54 0 0 0 0-11.08Zm0 9.14a3.6 3.6 0 1 1 0-7.2 3.6 3.6 0 0 1 0 7.2Zm5.76-9.35a1.29 1.29 0 1 1-2.58 0 1.29 1.29 0 0 1 2.58 0Z',
  twitter:
    'M18.9 3H21.7l-6.1 7 7.2 9.5h-5.6l-4.4-5.8-5 5.8H4.9l6.5-7.5L4.5 3h5.7l4 5.3L18.9 3Zm-1 15h1.6L8.2 4.9H6.5L17.9 18Z',
  facebook:
    'M13.4 21.9v-8.4h2.8l.4-3.3h-3.2V8.1c0-.9.3-1.6 1.7-1.6h1.7V3.5c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.5H7.3v3.3h2.8v8.4h3.3Z',
  linkedin:
    'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm7 0h3.8v1.6h.05c.53-.97 1.83-2 3.77-2 4.03 0 4.78 2.5 4.78 5.75V21h-4v-5.4c0-1.3-.02-2.96-1.8-2.96-1.8 0-2.08 1.4-2.08 2.86V21h-4V9.5Z',
};

const NAV_COLUMNS = [
  {
    title: 'Platform',
    links: [
      { label: 'Home', to: '/' },
      { label: 'Programs', to: '/#programs' },
      { label: 'About', to: '/#about' },
      { label: 'Features', to: '/#features' },
    ],
  },
  {
    title: 'Programs',
    links: [
      { label: 'Beginner English', to: '/#programs' },
      { label: 'Conversational English', to: '/#programs' },
      { label: 'Business English', to: '/#programs' },
      { label: 'IELTS / TOEFL', to: '/#programs' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Contact Us', to: '/contact' },
      { label: 'FAQ', to: '/faq' },
      { label: 'Help Center', to: '/help-center' },
      { label: 'Copyright', to: '/copyright' },
    ],
  },
];

const SOCIALS = [
  { key: 'instagram', label: 'Instagram' },
  { key: 'twitter', label: 'Twitter' },
  { key: 'facebook', label: 'Facebook' },
  { key: 'linkedin', label: 'LinkedIn' },
];

export default function Footer() {
  return (
    <footer className="relative border-t-[3px] border-ink bg-ink pt-20 pb-8 text-white/70">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.3fr_repeat(3,1fr)]">
          <div className="max-w-xs">
            <Link to="/" className="inline-flex items-center">
              <img src={logoMono} alt="EnglishPath" className="h-9 w-auto sm:h-10" />
            </Link>
            <p className="mt-4 text-[14px] leading-relaxed">
              A modern English learning platform helping learners worldwide
              build real, lasting fluency, one guided step at a time.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {SOCIALS.map(({ key, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="neo-sm flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-red"
                >
                  <SocialIcon path={ICONS[key]} />
                </a>
              ))}
            </div>
          </div>

          {NAV_COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="font-mono text-[12px] font-bold uppercase tracking-[0.1em] text-sky/70">
                {col.title}
              </h4>
              <ul className="mt-5 flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="link-draw text-[14.5px] transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t-2 border-white/15 pt-7 sm:flex-row">
          <Link
            to="/copyright"
            className="font-mono text-[12px] text-white/50 hover:text-white"
          >
            © {new Date().getFullYear()} EnglishPath. All rights reserved.
          </Link>
          <p className="font-mono text-[12px] text-white/50">
            Made for learners, everywhere.
          </p>
        </div>
      </div>
    </footer>
  );
}
