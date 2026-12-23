import Head from 'next/head';
import Layout from '@/components/layout';
import Link from 'next/link';
import Image from 'next/image';

const stack = [
  ["Frontend", "React.js, Next.js, JavaScript/TypeScript, responsive UI architecture"],
  ["Backend", "Node.js, Laravel, Postgres/Drizzle, API integrations"],
  ["Delivery", "Vercel, CI/CD, CDN and image optimization pipelines"],
  ["Strategy", "Performance, SEO, analytics, product delivery, and mentoring"],
];

const reviews = [
  { job: "Wix API, Next.js Developer", score: "5.0", quote: "Highly recommend Mohammed! They were super helpful and completed my task incredibly fast. Excellent work and very efficient!" },
  { job: "React-Next.js-GraphQL-TypeScript", score: "4.4", quote: "Mohammed is highly skilled in React, NextJs and Typescript. He is able to plan project structure and implement the task." },
  { job: "Tree Chart/Flow Chart - React", score: "5.0", quote: "Awesome job by Mohammad. Looking forward to work with him again." },
  { job: "Spinning Wheel Project", score: "5.0", quote: "One of the best freelancers i have worked with" },
];

const builds = [
  "AI-powered SaaS MVPs and web apps",
  "React Native apps with Expo, push notifications, and store deployment",
  "Lovable prototypes turned into production products",
  "n8n workflow automation with CRM and AI-agent integrations",
  "OpenAI and Claude integrations",
  "Stripe subscriptions, usage-based billing, and checkout",
  "Internal dashboards, admin panels, and role-based access",
  "Real-time notifications, live updates, and collaboration",
  "Core Web Vitals tuning, bundle reduction, and caching",
];

const results = [
  "15+ production apps delivered using React and Supabase",
  "Automation systems saving clients 20+ hours per week",
  "AI MVP launches in 2 to 4 week sprint cycles",
  "Mobile apps supporting 50K+ active users",
];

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
      <section className="band-cyan hero">
          <div className="hero-text">
            <h1 className="display">Engineering with empathy</h1>
            <p className="mt-7 max-w-xl text-lg text-body sm:text-xl">
              I am Mohammed Poolwala, co-founder of WEBSRC. We help founders and teams own their backend,
              ship production AI apps, and harden MVPs with practical full-stack engineering.
            </p>
            <p className="mt-4 max-w-xl text-body">
              13+ years in software engineering. Currently working in Forward Deployed AI Engineering, and
              through WEBSRC I also run Lovable to Supabase migrations, AI product builds, automation
              systems, and full-stack delivery for startups and teams.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">Start a project</Link>
              <Link href="/services" className="btn-ghost-light">See services</Link>
            </div>
          </div>
          <div className="relative min-h-[420px] self-stretch">
            <Image
              src="/images/founder-websrc.png"
              alt="Mohammed Poolwala, co-founder of WEBSRC"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover object-top"
              priority
            />
          </div>
      </section>

      <section className="band">
        <div className="wrap grid gap-16 py-20 sm:py-28 lg:grid-cols-2">
          <div>
            <h2 className="heading">How I work</h2>
            <p className="mt-6 max-w-lg text-lg text-body">
              My process is practical: define value early, ship in iterations, and improve with user feedback.
              You get clear scoping, weekly releases, and a handoff your team can own.
            </p>
            <dl className="mt-10 max-w-xl">
              {stack.map(([k, v]) => (
                <div key={k} className="grid gap-x-6 border-t border-rule py-3 sm:grid-cols-[8rem_1fr]">
                  <dt className="font-bold">{k}</dt>
                  <dd className="text-body">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="heading">Recent work</h2>
            <div className="mt-8 space-y-8">
              <div className="cell"><h3>saleshero.dk</h3><p>+35% Lighthouse performance with cleaner UX and faster authoring workflow.</p></div>
              <div className="cell"><h3>newmedimmediatecare.com</h3><p>Website with online booking for a three-clinic urgent care group.</p></div>
              <div className="cell"><h3>mypure.co.uk</h3><p>Magento to Shopify move for a UK beauty store with 5,000+ products, delivered with Wow Group.</p></div>
            </div>
            <Link href="/#projects" className="text-link mt-8 inline-block">See all projects</Link>
          </div>
        </div>
      </section>

      <section className="band-ink">
        <div className="wrap py-20 sm:py-28">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
            <h2 className="heading">Top Rated on Upwork, with 100% Job Success</h2>
            <p className="text-lg text-body">
              4.8 out of 5 across 15 reviews, 19 jobs and 283 hours.{" "}
              <a href="https://www.upwork.com/freelancers/~0127aaf7f87ebb7377" target="_blank" rel="noopener noreferrer" className="text-link">Check the profile</a>
            </p>
          </div>
          <div className="mt-14 grid gap-x-12 gap-y-14 md:grid-cols-3">
            {reviews.map((r, i) => (
              <figure key={r.job} className={i === 0 ? "md:col-span-3" : ""}>
                <blockquote className={i === 0 ? "heading max-w-5xl text-[#22d0f2]" : "heading-sm"}>“{r.quote}”</blockquote>
                <figcaption className="mt-4 text-body">{r.job}, rated {r.score}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap grid gap-16 py-20 sm:py-28 lg:grid-cols-2">
          <div>
            <h2 className="heading">What I build</h2>
            <ul className="ticks mt-8">{builds.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div>
            <h2 className="heading">Results so far</h2>
            <ul className="ticks mt-8">{results.map((x) => <li key={x}>{x}</li>)}</ul>
            <Link href="/contact" className="btn-primary mt-10">Work with WEBSRC</Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}


