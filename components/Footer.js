import Link from 'next/link';
import { servicePageList } from '@/lib/services';

const WHATSAPP_NUMBER = String(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918109041335").replace(/[^\d]/g, "");
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;

const Footer = () => {
  const migrationLinks = servicePageList.filter((p) =>
    [
      'lovable-to-supabase',
      'lovable-migration',
      'bolt-to-supabase',
      'firebase-to-supabase',
      'supabase-audit',
      'supabase-consulting',
      'ai-mvp-to-production',
    ].includes(p.slug)
  );

  return (
    <footer className="band-ink overflow-hidden">
      <div className="wrap pt-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <p className="heading-sm max-w-sm">Have an unfinished build, or more client work than your team can handle?</p>
            <a href="mailto:info@websrc.uk" className="text-link mt-5 inline-block text-xl">info@websrc.uk</a>
          </div>
          <div>
            <h4 className="font-bold">Pages</h4>
            <ul className="mt-3 space-y-2 text-base text-body">
              <li><Link href="/about" className="hover:text-ink">About</Link></li>
              <li><Link href="/services" className="hover:text-ink">Services</Link></li>
              <li><Link href="/crayon-editor" className="hover:text-ink">Crayon Editor</Link></li>
              <li><Link href="/book" className="hover:text-ink">Book a call</Link></li>
              <li><Link href="/contact" className="hover:text-ink">Contact</Link></li>
              <li><Link href="/privacy" className="hover:text-ink">Privacy</Link></li>
              <li><Link href="/terms" className="hover:text-ink">Terms</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold">Migrations</h4>
            <ul className="mt-3 space-y-2 text-base text-body">
              {migrationLinks.map((page) => (
                <li key={page.slug}>
                  <Link href={`/${page.slug}`} className="hover:text-ink">{page.navLabel}</Link>
                </li>
              ))}
              <li><Link href="/services" className="hover:text-ink">All services</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold">Elsewhere</h4>
            <ul className="mt-3 space-y-2 text-base text-body">
              <li><a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="hover:text-ink">WhatsApp +91 81090 41335</a></li>
              <li><a href="https://www.linkedin.com/in/mohammed-poolwala-41621896/" target="_blank" rel="noopener noreferrer" className="hover:text-ink">LinkedIn</a></li>
              <li><a href="https://www.upwork.com/freelancers/~0127aaf7f87ebb7377" target="_blank" rel="noopener noreferrer" className="hover:text-ink">Upwork</a></li>
              <li><a href="https://github.com/Mohammed-Poolwla" target="_blank" rel="noopener noreferrer" className="hover:text-ink">GitHub</a></li>
              <li><a href="https://medium.com/@mohammed.poolwala_1888" target="_blank" rel="noopener noreferrer" className="hover:text-ink">Medium</a></li>
            </ul>
          </div>
        </div>
        <p className="mt-14 text-sm text-body">© {new Date().getFullYear()} WEBSRC, Indore, India</p>
      </div>
      <p aria-hidden="true" className="mt-4 select-none whitespace-nowrap text-center text-[17.6vw] font-extrabold leading-[0.72] tracking-[-0.05em] text-[#22d0f2] [font-stretch:125%] [margin-bottom:-0.04em]">
        WEBSRC
      </p>
    </footer>
  );
};

export default Footer;
