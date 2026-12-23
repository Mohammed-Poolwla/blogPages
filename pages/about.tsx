import Head from 'next/head';
import Layout from '@/components/layout';
import Link from 'next/link';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <Layout>
      <Head>
        <title>About Mohammed Poolwala | WEBSRC</title>
        <meta
          name="description"
          content="Mohammed Poolwala is co-founder of WEBSRC and works in Forward Deployed AI Engineering. WEBSRC also delivers Lovable to Supabase migration, AI web apps, automation, and product engineering."
        />
        <meta
          name="keywords"
          content="Mohammed Poolwala, Forward Deployed AI Engineering, WEBSRC, Lovable to Supabase, AI web apps, n8n automation, Supabase migration"
        />
        <meta name="author" content="Mohammed Poolwala" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://www.websrc.uk/about" />
        <meta property="og:type" content="profile" />
        <meta property="og:title" content="About Mohammed Poolwala | WEBSRC" />
        <meta
          property="og:description"
          content="Co-founder of WEBSRC. Forward Deployed AI Engineering, plus Lovable to Supabase migration, AI apps, automation, and production engineering."
        />
        <meta property="og:url" content="https://www.websrc.uk/about" />
        <meta property="og:image" content="https://www.websrc.uk/images/founder-websrc.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About Mohammed Poolwala | WEBSRC" />
        <meta
          name="twitter:description"
          content="Co-founder of WEBSRC. Forward Deployed AI Engineering, plus Lovable to Supabase migration, AI apps, automation, and production engineering."
        />
        <meta name="twitter:image" content="https://www.websrc.uk/images/founder-websrc.png" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Mohammed Poolwala",
            jobTitle: "Forward Deployed AI Engineering",
            description:
              "Co-founder of WEBSRC. Works in Forward Deployed AI Engineering and also delivers Lovable to Supabase migration, AI web apps, automation, and production product engineering.",
            url: "https://www.websrc.uk/about",
            image: "https://www.websrc.uk/images/founder-websrc.png",
            worksFor: {
              "@type": "Organization",
              name: "WEBSRC",
              url: "https://www.websrc.uk",
            },
            sameAs: [
              "https://www.linkedin.com/in/mohammed-poolwala-41621896/",
              "https://www.upwork.com/freelancers/~0127aaf7f87ebb7377",
              "https://github.com/Mohammed-Poolwla",
              "https://medium.com/@mohammed.poolwala_1888"
            ]
          })
        }} />
      </Head>
      <section className="parallax-hero">
        <div className="parallax-layer layer-grid" />
        <div className="parallax-layer layer-glow" />
        <div className="relative mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-10 lg:grid-cols-[340px_1fr] lg:items-center">
            <div className="glass-panel overflow-hidden">
              <Image
                src="/images/founder-websrc.png"
                alt="Mohammed Poolwala, co-founder of WEBSRC"
                width={680}
                height={680}
                className="h-full w-full object-cover"
                priority
              />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-sky-700">About WEBSRC</p>
              <h1 className="mt-4 text-4xl font-black uppercase tracking-[0.08em] text-slate-900 sm:text-5xl">
                Engineering with empathy
              </h1>
              <p className="mt-5 max-w-3xl text-base text-slate-600 sm:text-lg">
                I am Mohammed Poolwala, co-founder of WEBSRC. We help founders and teams own their backend,
                ship production AI apps, and harden MVPs with practical full-stack engineering.
              </p>
              <p className="mt-3 max-w-3xl text-sm text-slate-600">
                13+ years in software engineering. Currently working in Forward Deployed AI Engineering,
                and through WEBSRC I also run Lovable to Supabase migrations, AI product builds,
                automation systems, and full-stack delivery for startups and teams.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/contact" className="btn-primary">Start a project</Link>
                <Link href="/services" className="btn-ghost-light">View services</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid gap-6 md:grid-cols-3">
            <article className="rounded-2xl border border-cyan-300/20 bg-cyan-300/10 p-6">
              <h2 className="text-xl font-semibold text-slate-900">What we build</h2>
              <p className="mt-3 text-sm text-slate-600">
                Lovable to Supabase migrations, AI web apps, automation systems, and scalable platforms with performance at the core.
              </p>
            </article>
            <article className="rounded-2xl border border-cyan-300/20 bg-cyan-300/10 p-6">
              <h2 className="text-xl font-semibold text-slate-900">How we deliver</h2>
              <p className="mt-3 text-sm text-slate-600">
                Clear scoping, weekly shipping cadence, and production-ready handoff so founders can own and grow their stack.
              </p>
            </article>
            <article className="rounded-2xl border border-cyan-300/20 bg-cyan-300/10 p-6">
              <h2 className="text-xl font-semibold text-slate-900">How we partner</h2>
              <p className="mt-3 text-sm text-slate-600">
                Every engagement is built with responsibility, clarity, and long-term value for the product and the team.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="parallax-light">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold text-[#0b1530]">Professional profile</h2>
              <p className="mt-4 text-slate-700">
                I design and ship modern applications with type-safe APIs, accessible UI, and measurable business outcomes.
                My process is practical: define value early, ship in iterations, and improve with user feedback.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-slate-700">
                <li>• Frontend: React.js, Next.js, JavaScript/TypeScript, responsive UI architecture</li>
                <li>• Backend: Node.js, Laravel, Postgres/Drizzle, API integrations</li>
                <li>• Delivery: Vercel, CI/CD, CDN and image optimization pipelines</li>
                <li>• Strategy: performance, SEO, analytics, product delivery, and mentoring</li>
              </ul>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-[#0b1530]">Selected impact</h2>
              <div className="mt-4 space-y-4">
                <div className="rounded-xl border border-slate-200 bg-white/90 p-4">
                  <h3 className="text-lg font-semibold text-[#0b1530]">saleshero.dk</h3>
                  <p className="text-sm text-slate-700">+35% Lighthouse performance with cleaner UX and faster authoring workflow.</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white/90 p-4">
                  <h3 className="text-lg font-semibold text-[#0b1530]">newmedimmediatecare.com</h3>
                  <p className="text-sm text-slate-700">Website with online booking for a three-clinic urgent care group.</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white/90 p-4">
                  <h3 className="text-lg font-semibold text-[#0b1530]">mypure.co.uk</h3>
                  <p className="text-sm text-slate-700">Magento to Shopify move for a UK beauty store with 5,000+ products, delivered with Wow Group.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="text-2xl font-bold text-slate-900">Client Reviews on Upwork</h2>
          <p className="mt-3 max-w-3xl text-slate-600">
            We help startups, agencies, and enterprise teams ship AI-powered apps and automation
            systems in weeks, not months. Our stack includes React, React Native, Supabase, Lovable,
            n8n, and practical AI integrations.
          </p>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
            <div className="rounded-2xl border border-cyan-300/25 bg-cyan-400/5 p-6">
              <h3 className="text-lg font-semibold text-slate-900">Upwork Profile Snapshot</h3>
              <p className="mt-2 text-sm text-slate-600">
                100% Job Success, Top Rated, 4.8 rating (15 reviews), 19 total jobs, and 283 total hours.
              </p>
              <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
                <Image
                  src="/images/upwork-profile.png"
                  alt="Upwork profile snapshot for Mohammed P."
                  width={1400}
                  height={1200}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-4 flex flex-wrap gap-3 text-sm">
                <a
                  href="https://www.upwork.com/freelancers/~0127aaf7f87ebb7377"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  View Upwork Profile
                </a>
                <a
                  href="https://www.linkedin.com/in/mohammed-poolwala-41621896/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost-light"
                >
                  View LinkedIn
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-cyan-300/25 bg-cyan-400/5 p-6">
              <h3 className="text-lg font-semibold text-slate-900">What I Build</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li>• AI-powered SaaS MVPs and web apps with production-ready architecture</li>
                <li>• React Native apps with Expo, push notifications, and store deployment</li>
                <li>• Lovable prototypes converted into scalable real-world products</li>
                <li>• n8n workflow automation with CRM and AI-agent integrations</li>
                <li>• OpenAI/Claude integrations with secure, practical product flows</li>
                <li>• Full-stack React + Next.js applications with Supabase auth and database design</li>
                <li>• Stripe subscriptions, usage-based billing, and checkout lifecycle automation</li>
                <li>• Internal dashboards, admin panels, and role-based access control systems</li>
                <li>• API-first architectures with webhook orchestration and third-party integrations</li>
                <li>• Real-time features such as notifications, live updates, and collaboration workflows</li>
                <li>• Performance optimization including CWV tuning, bundle reduction, and caching strategy</li>
                <li>• End-to-end delivery from product scoping to launch support and iteration</li>
              </ul>
              <h4 className="mt-5 text-sm font-semibold uppercase tracking-[0.15em] text-sky-700">Recent Results</h4>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li>• 15+ production apps delivered using React + Supabase</li>
                <li>• Automation systems saving clients 20+ hours per week</li>
                <li>• AI MVP launches in 2–4 week sprint cycles</li>
                <li>• Mobile apps supporting 50K+ active users</li>
                <li>• 100% Job Success and Top Rated status on Upwork</li>
                <li>• 19 completed jobs and 283+ tracked hours across global clients</li>
                <li>• 4.8/5 average feedback score across 15 verified reviews</li>
                <li>• Faster time-to-market through weekly release cycles and clear technical roadmaps</li>
                <li>• Reduced manual operations with n8n automation and AI-assisted business workflows</li>
                <li>• Stable production systems with proactive testing and pre-handoff QA checks</li>
              </ul>
            </div>
          </div>

          <div className="mt-10">
            <h3 className="text-xl font-bold text-slate-900">Verified Client Feedback</h3>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <article className="rounded-xl border border-slate-200 bg-white p-5">
                <p className="text-sm text-sky-700">Wix API, Next.js Developer • 5.0</p>
                <p className="mt-2 text-lg leading-none text-amber-300" aria-label="5 star rating">★★★★★</p>
                <p className="mt-3 text-slate-700">
                  &quot;Highly recommend Mohammed! They were super helpful and completed my task incredibly fast.
                  Excellent work and very efficient!&quot;
                </p>
              </article>
              <article className="rounded-xl border border-slate-200 bg-white p-5">
                <p className="text-sm text-sky-700">React-Next.js-GraphQL-TypeScript • 4.4</p>
                <p className="mt-2 text-lg leading-none text-amber-300" aria-label="4.4 star rating">★★★★☆</p>
                <p className="mt-3 text-slate-700">
                  &quot;Mohammed is highly skilled in React, NextJs and Typescript. He is able to plan project
                  structure and implement the task.&quot;
                </p>
              </article>
              <article className="rounded-xl border border-slate-200 bg-white p-5">
                <p className="text-sm text-sky-700">Tree Chart/Flow Chart - React • 5.0</p>
                <p className="mt-2 text-lg leading-none text-amber-300" aria-label="5 star rating">★★★★★</p>
                <p className="mt-3 text-slate-700">
                  &quot;Awesome job by Mohammad. Looking forward to work with him again.&quot;
                </p>
              </article>
              <article className="rounded-xl border border-slate-200 bg-white p-5">
                <p className="text-sm text-sky-700">Spinning Wheel Project • 5.0</p>
                <p className="mt-2 text-lg leading-none text-amber-300" aria-label="5 star rating">★★★★★</p>
                <p className="mt-3 text-slate-700">
                  &quot;One of the best freelancers i have worked with&quot;
                </p>
              </article>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <div className="overflow-hidden rounded-xl border border-slate-200">
                <Image
                  src="/images/upwork-review-1.png"
                  alt="Upwork review screenshot one"
                  width={1200}
                  height={360}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-xl border border-slate-200">
                <Image
                  src="/images/upwork-review-2.png"
                  alt="Upwork review screenshot two"
                  width={1200}
                  height={360}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-xl border border-slate-200">
                <Image
                  src="/images/upwork-review-3.png"
                  alt="Upwork review screenshot three"
                  width={1200}
                  height={360}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="text-2xl font-bold text-slate-900">Connect with WEBSRC</h2>
          <p className="mt-2 text-slate-600">
            If you need a high-performing website, content platform, or a trusted digital partner, let us build it together.
          </p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            <a className="text-sky-700 hover:text-sky-700" href="https://www.linkedin.com/in/mohammed-poolwala-41621896/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="text-sky-700 hover:text-sky-700" href="https://github.com/Mohammed-Poolwla" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className="text-sky-700 hover:text-sky-700" href="https://www.upwork.com/freelancers/~0127aaf7f87ebb7377" target="_blank" rel="noopener noreferrer">Upwork</a>
            <a className="text-sky-700 hover:text-sky-700" href="https://medium.com/@mohammed.poolwala_1888" target="_blank" rel="noopener noreferrer">Medium</a>
          </div>
          <div className="mt-8">
            <Link href="/contact" className="btn-primary">Work with WEBSRC</Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}


