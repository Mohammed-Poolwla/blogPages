import Head from 'next/head';
import Layout from '@/components/layout';
import Link from 'next/link';
import {
  DevicePhoneMobileIcon,
  GlobeAltIcon,
  ServerStackIcon,
  SparklesIcon,
  NewspaperIcon,
  CpuChipIcon,
  BoltIcon,
  CircleStackIcon,
  ShoppingBagIcon,
  UserGroupIcon,
} from '@heroicons/react/24/outline';

const services = [
  {
    title: 'AI Web Apps & SaaS MVPs',
    description: 'Production-ready React/Next.js apps with Supabase, AI features, billing, and scalable architecture.',
    icon: CpuChipIcon,
  },
  {
    title: 'React & Next.js Frontends',
    description: 'High-converting interfaces, design systems, responsive UX, and clean component architecture.',
    icon: GlobeAltIcon,
  },
  {
    title: 'Mobile Apps (iOS + Android)',
    description: 'React Native + Expo delivery with push notifications, offline sync, and store submissions.',
    icon: DevicePhoneMobileIcon,
  },
  {
    title: 'Shopify Stores',
    description: 'New Shopify builds, custom features, and migrations from platforms like Magento.',
    icon: ShoppingBagIcon,
  },
  {
    title: 'White-Label Development',
    description: 'Extra delivery capacity for agencies. We build under your brand and your process.',
    icon: UserGroupIcon,
  },
  {
    title: 'n8n Automation Systems',
    description: 'Business workflow automation with CRM integrations, AI agent routing, and webhook orchestration.',
    icon: BoltIcon,
  },
  {
    title: 'Backend & API Engineering',
    description: 'Supabase, Node, and Laravel backends, secure auth, API integrations, and real-time data flows.',
    icon: ServerStackIcon,
  },
  {
    title: 'Marketing Sites & SEO',
    description: 'Conversion-focused marketing sites, technical SEO, and content platforms that support product growth.',
    icon: NewspaperIcon,
  },
  {
    title: 'Data & Database Design',
    description: 'Postgres schema design, performance optimization, and maintainable data models for growth.',
    icon: CircleStackIcon,
  },
  {
    title: 'Performance & Reliability',
    description: 'Core Web Vitals optimization, QA before handoff, and stable deployments with fast feedback loops.',
    icon: SparklesIcon,
  },
];

export default function ServicesPage() {
  return (
    <Layout>
      <Head>
        <title>Services | Lovable to Supabase Migration &amp; Product Engineering | WEBSRC</title>
        <meta
          name="description"
          content="WEBSRC services: Lovable to Supabase migration, AI web apps, React/Next.js, React Native, n8n automations, and production product delivery. Led by Mohammed Poolwala."
        />
        <meta
          name="keywords"
          content="WEBSRC services, Lovable to Supabase, AI web apps, React Native, n8n automation, Supabase migration, product engineering"
        />
        <meta name="author" content="Mohammed Poolwala" />
        <link rel="canonical" href="https://www.websrc.uk/services" />
        <meta property="og:title" content="Services | Lovable to Supabase Migration & Product Engineering | WEBSRC" />
        <meta
          property="og:description"
          content="WEBSRC services: Lovable to Supabase migration, AI web apps, React/Next.js, React Native, n8n automations, and production product delivery."
        />
        <meta property="og:url" content="https://www.websrc.uk/services" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="Services | Lovable to Supabase Migration & Product Engineering | WEBSRC" />
        <meta
          name="twitter:description"
          content="WEBSRC services: Lovable to Supabase migration, AI web apps, React/Next.js, React Native, n8n automations, and production product delivery."
        />
      </Head>
      <section className="parallax-hero">
        <div className="parallax-layer layer-grid" />
        <div className="parallax-layer layer-glow" />
        <div className="relative mx-auto max-w-6xl px-6 py-16">
          <p className="text-xs uppercase tracking-[0.28em] text-sky-700">What WEBSRC Delivers</p>
          <h1 className="mt-2 text-4xl font-black uppercase tracking-[0.08em] text-slate-900 sm:text-5xl">Services</h1>
          <p className="mt-4 max-w-3xl text-slate-600">
            We help startups, agencies, and enterprise teams ship AI-powered products and workflow automation in weeks,
            not months. You get full-stack execution, daily communication, and production-ready delivery.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="glass-tile p-4 text-center">
              <div className="text-2xl font-black text-sky-700">15+</div>
              <p className="text-sm text-slate-600">Production Apps Delivered</p>
            </div>
            <div className="glass-tile p-4 text-center">
              <div className="text-2xl font-black text-sky-700">20+ hrs</div>
              <p className="text-sm text-slate-600">Saved per week via automation</p>
            </div>
            <div className="glass-tile p-4 text-center">
              <div className="text-2xl font-black text-sky-700">2-4 Weeks</div>
              <p className="text-sm text-slate-600">MVP sprint timeline</p>
            </div>
            <div className="glass-tile p-4 text-center">
              <div className="text-2xl font-black text-sky-700">4 Hours</div>
              <p className="text-sm text-slate-600">Average first response</p>
            </div>
          </div>

          <div className="mt-10">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-sky-700">Migration and Supabase</p>
                <h2 className="mt-2 text-2xl font-semibold text-slate-900">Specialist landing pages</h2>
              </div>
              <Link href="/lovable-to-supabase" className="text-sm text-sky-700 hover:text-sky-700">
                Start with Lovable to Supabase →
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { href: '/lovable-to-supabase', title: 'Lovable to Supabase', body: 'Migrate Lovable Cloud to Supabase: database, auth, storage, and RLS.' },
                { href: '/lovable-migration', title: 'Lovable Migration', body: 'Lovable migration service to exit Lovable Cloud with production ownership.' },
                { href: '/migrate-lovable-cloud-to-supabase-for-free', title: 'Free vs paid migration', body: 'Can you migrate Lovable Cloud to Supabase for free? Honest cost breakdown.' },
                { href: '/bolt-to-supabase', title: 'Bolt to Supabase', body: 'Move Bolt apps to Supabase without a full rewrite.' },
                { href: '/replit-to-supabase', title: 'Replit to Supabase', body: 'Take Replit prototypes into production Supabase setups.' },
                { href: '/v0-to-supabase', title: 'v0 to Supabase', body: 'Connect v0 UIs to a real Supabase backend.' },
                { href: '/firebase-to-supabase', title: 'Firebase to Supabase', body: 'Migrate Auth, Firestore/RTDB, and Storage to Supabase.' },
                { href: '/bubble-to-supabase', title: 'Bubble to Supabase', body: 'Leave Bubble with data ownership and a maintainable backend.' },
                { href: '/supabase-audit', title: 'Supabase Audit', body: 'RLS, schema, auth, and performance review with a ranked fix list.' },
                { href: '/supabase-consulting', title: 'Supabase Consulting', body: 'Architecture, RLS, and hands-on Supabase help.' },
                { href: '/ai-mvp-to-production', title: 'AI MVP to Production', body: 'Harden AI-built MVPs for real users and launch.' },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md"
                >
                  <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{item.body}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-cyan-300/30 bg-cyan-300/10 p-6 sm:p-8">
              <p className="text-xs uppercase tracking-[0.24em] text-sky-700">Featured service</p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-900">Lovable to Supabase Migration</h2>
              <p className="mt-3 max-w-3xl text-sm text-slate-700 sm:text-base">
                Move Lovable Cloud to your own Supabase: Postgres, Auth, Storage, Row Level Security, Edge Functions,
                and a production cutover plan. Free migration audit.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/lovable-to-supabase" className="btn-primary">
                  View migration page
                </Link>
                <Link href="/lovable-to-supabase#audit" className="btn-ghost-light">
                  Get free audit
                </Link>
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <p className="text-xs uppercase tracking-[0.24em] text-sky-700">House product</p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-900">Crayon Editor</h2>
              <p className="mt-3 max-w-3xl text-sm text-slate-700 sm:text-base">
                Our live proof point: Lovable → self-hosted Supabase + Postgres, SEO-friendly Next.js, and React Native
                for Android &amp; iOS — used by real creators.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/crayon-editor" className="btn-primary">
                  View case study
                </Link>
                <a
                  href="https://crayoneditor.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost-light"
                >
                  Open product
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-5">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article key={service.title} className="rounded-2xl border border-slate-200 bg-white p-6 backdrop-blur-sm">
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-50">
                    <Icon className="h-6 w-6 text-sky-700" />
                  </div>
                  <h2 className="mb-2 text-xl font-semibold text-slate-900">{service.title}</h2>
                  <p className="text-slate-600">{service.description}</p>
                </article>
              );
            })}
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 backdrop-blur-sm">
              <h3 className="text-xl font-semibold text-slate-900">Engagement Model</h3>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                <li>• Discovery: goals, user flow, technical scope, and rollout plan</li>
                <li>• Build: rapid weekly execution with transparent progress updates</li>
                <li>• QA + Launch: tested handoff, production deployment, and post-launch support</li>
                <li>• Optimization: ongoing improvements based on usage and performance data</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-cyan-300/30 bg-cyan-300/10 p-6">
              <h3 className="text-xl font-semibold text-slate-900">Best Fit Clients</h3>
              <ul className="mt-4 space-y-2 text-sm text-slate-700">
                <li>• Founders launching MVPs with AI or automation requirements</li>
                <li>• Agencies needing reliable full-stack delivery capacity</li>
                <li>• Teams modernizing legacy products and workflows</li>
                <li>• Businesses that value clear communication and execution speed</li>
              </ul>
            </div>
          </div>

          <div className="mt-10">
            <Link href="/contact" className="btn-primary">Request a Quote</Link>
            <span className="ml-3 text-sm text-slate-600">Share your idea and get a technical roadmap.</span>
          </div>
        </div>
      </section>
    </Layout>
  );
}


