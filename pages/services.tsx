import Head from 'next/head';
import Layout from '@/components/layout';
import Image from 'next/image';
import Link from 'next/link';

const services = [
  {
    title: 'AI Web Apps & SaaS MVPs',
    description: 'Production-ready React/Next.js apps with Supabase, AI features, billing, and scalable architecture.',
  },
  {
    title: 'React & Next.js Frontends',
    description: 'High-converting interfaces, design systems, responsive UX, and clean component architecture.',
  },
  {
    title: 'Mobile Apps (iOS + Android)',
    description: 'React Native + Expo delivery with push notifications, offline sync, and store submissions.',
  },
  {
    title: 'Shopify Stores',
    description: 'New Shopify builds, custom features, and migrations from platforms like Magento.',
  },
  {
    title: 'White-Label Development',
    description: 'Extra delivery capacity for agencies. We build under your brand and your process.',
  },
  {
    title: 'n8n Automation Systems',
    description: 'Business workflow automation with CRM integrations, AI agent routing, and webhook orchestration.',
  },
  {
    title: 'Backend & API Engineering',
    description: 'Supabase, Node, and Laravel backends, secure auth, API integrations, and real-time data flows.',
  },
  {
    title: 'Marketing Sites & SEO',
    description: 'Conversion-focused marketing sites, technical SEO, and content platforms that support product growth.',
  },
  {
    title: 'Data & Database Design',
    description: 'Postgres schema design, performance optimization, and maintainable data models for growth.',
  },
  {
    title: 'Performance & Reliability',
    description: 'Core Web Vitals optimization, QA before handoff, and stable deployments with fast feedback loops.',
  },
];

const migrations = [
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
];

const stages = [
  { title: 'Discovery', body: 'Goals, user flow, technical scope, and rollout plan.' },
  { title: 'Build', body: 'Weekly releases with progress you can see.' },
  { title: 'QA and launch', body: 'Tested handoff, production deployment, and post-launch support.' },
  { title: 'Improve', body: 'Ongoing changes based on usage and performance data.' },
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
      <section className="band-cyan">
        <div className="wrap grid items-end gap-10 py-16 sm:py-24 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
          <h1 className="display">Migrations, apps, stores and automation, built to production.</h1>
          <div>
            <p className="text-lg text-body">
              We work with startups, agencies and enterprise teams. Most MVPs take two to four weeks, and we usually reply within four hours.
            </p>
            <Link href="/contact" className="btn-primary mt-6">Request a quote</Link>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap py-20 sm:py-28">
          <h2 className="heading">What we build</h2>
          <ul className="mt-10">
            {services.map((service) => (
              <li key={service.title} className="grid gap-x-8 gap-y-2 border-t-2 border-ink py-6 lg:grid-cols-2">
                <h3 className="heading-sm">{service.title}</h3>
                <p className="max-w-[60ch] text-body">{service.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band-ink">
        <div className="wrap grid gap-12 py-20 sm:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            <h2 className="heading">Moving to Supabase</h2>
            <p className="mt-5 max-w-md text-lg text-body">
              Our specialist service. Postgres, auth, storage, Row Level Security, Edge Functions and a production cutover plan.
            </p>
            <Link href="/lovable-to-supabase#audit" className="btn-primary mt-8">Get a free audit</Link>
          </div>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {migrations.map((item) => (
              <li key={item.href} className="border-t border-rule">
                <Link href={item.href} className="group block py-5">
                  <h3 className="text-xl font-bold group-hover:text-link">{item.title}</h3>
                  <p className="mt-1 text-body">{item.body}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band-mist">
        <div className="grid lg:grid-cols-2">
          <Link href="/crayon-editor" className="shot min-h-[300px]" aria-label="Crayon Editor case study">
            <Image src="/landing-images/crayoneditor-com.png" alt="Crayon Editor" width={1024} height={509} sizes="(min-width: 1024px) 50vw, 100vw" />
          </Link>
          <div className="px-[clamp(20px,4vw,56px)] py-16 sm:py-24">
            <h2 className="heading">We did it with our own product first</h2>
            <p className="mt-5 max-w-lg text-lg text-body">
              Crayon Editor started on Lovable. We moved it to self-hosted Supabase and Postgres, rebuilt the web app in Next.js, and shipped React Native apps for Android and iOS.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/crayon-editor" className="btn-primary">Read the case study</Link>
              <a href="https://crayoneditor.com/" target="_blank" rel="noopener noreferrer" className="btn-ghost-light">Open Crayon</a>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap grid gap-16 py-20 sm:py-28 lg:grid-cols-2">
          <div>
            <h2 className="heading">How a project runs</h2>
            <ol className="trace mt-10">
              {stages.map((s) => (
                <li key={s.title}>
                  <h3 className="text-xl font-bold">{s.title}</h3>
                  <p className="mt-1 text-body">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="heading">Who we suit</h2>
            <ul className="ticks mt-10 text-lg">
              <li>Founders launching MVPs with AI or automation requirements</li>
              <li>Agencies needing reliable full-stack delivery capacity</li>
              <li>Teams modernising legacy products and workflows</li>
              <li>Businesses that value clear communication and execution speed</li>
            </ul>
            <Link href="/contact" className="btn-primary mt-10">Tell us about your project</Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}


