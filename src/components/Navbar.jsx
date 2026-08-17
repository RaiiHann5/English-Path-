import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import logo from '../assets/logo.svg';
import LanguageSwitcher from './LanguageSwitcher';

const LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Programs', href: '#programs' },
  { label: 'About', href: '#about' },
  { label: 'Features', href: '#features' },
  { label: 'Contact', href: '#contact' },
];

function Logo() {
  return (
    <Link to="/" className="group flex items-center">
      <img
        src={logo}
        alt="EnglishPath"
        className="group-wiggle h-9 w-auto sm:h-10"
      />
    </Link>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b-[3px] border-ink bg-bg-soft/95 backdrop-blur-md'
          : 'border-b-[3px] border-transparent bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5 lg:px-10">
        <Logo />

        <ul className="hidden items-center gap-1 lg:flex">
          {LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="link-draw block px-4 py-2 text-[14.5px] font-semibold text-ink/80 transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher />
          <Link
            to="/login"
            className="neo-btn group inline-flex items-center gap-2 rounded-xl bg-red px-5 py-2.5 text-[13.5px] font-bold text-white"
          >
            Start Learning
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher />
          <button
            className="neo-sm inline-flex h-10 w-10 items-center justify-center rounded-xl bg-panel text-ink"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <div
        className={`overflow-hidden transition-[max-height] duration-300 lg:hidden ${
          open ? 'max-h-96' : 'max-h-0'
        }`}
      >
        <ul className="flex flex-col gap-1 border-t-[3px] border-ink bg-bg-soft px-6 pb-5 pt-3">
          {LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-[15px] font-semibold text-ink hover:bg-sky/40"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <Link
              to="/login"
              onClick={() => setOpen(false)}
              className="neo-btn flex items-center justify-center gap-2 rounded-xl bg-blue px-5 py-3 text-[14px] font-bold text-white"
            >
              Start Learning
              <ArrowRight className="h-4 w-4" />
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
