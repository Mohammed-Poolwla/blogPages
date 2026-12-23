import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Logo from './Logo';

const links = [
  { href: '/#projects', label: 'Work' },
  { href: '/services', label: 'Services' },
  { href: '/lovable-to-supabase', label: 'Lovable to Supabase' },
  { href: '/crayon-editor', label: 'Crayon' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { pathname } = useRouter();
  const current = (href) => (pathname === href ? 'page' : undefined);

  return (
    <header className="sheet sticky top-0 z-50">
      <div className="flex min-h-[72px] items-stretch justify-between pl-[clamp(20px,4vw,56px)]">
        <Link href="/" className="inline-flex items-center" aria-label="WEBSRC home">
          <Logo className="text-[1.45rem] sm:text-[1.7rem]" />
        </Link>

        <nav className="hidden items-stretch gap-7 text-base font-semibold lg:flex" aria-label="Main">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={current(l.href)}
              className="flex items-center border-b-4 border-t-4 border-transparent transition-colors hover:border-b-[#22d0f2] aria-[current=page]:border-b-[#06224a]"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/book"
            className="ml-2 flex items-center bg-[#06224a] px-8 font-bold text-white transition-colors hover:bg-[#ff5a2b] hover:text-[#06224a]"
          >
            Book a call
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          className="bg-[#06224a] px-6 text-base font-bold text-white lg:hidden"
        >
          {isMenuOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {isMenuOpen && (
        <nav id="mobile-menu" className="bg-[#06224a] px-5 pb-8 pt-3 text-white lg:hidden" aria-label="Mobile">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setIsMenuOpen(false)}
              className="block border-b border-white/25 py-3 text-2xl font-bold tracking-tight"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/book"
            onClick={() => setIsMenuOpen(false)}
            className="mt-6 flex min-h-[52px] items-center justify-center bg-[#22d0f2] font-bold text-[#06224a]"
          >
            Book a call
          </Link>
        </nav>
      )}
    </header>
  );
};

export default Header;
