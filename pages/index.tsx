/* eslint-disable @next/next/no-sync-scripts */
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import Layout from "@/components/layout";
import FaqAccordion, { faqSchema } from "@/components/migration/FaqAccordion";
import MigrationForm, { WhatsAppAuditCard } from "@/components/migration/MigrationForm";
import { generalFaqs } from "@/lib/generalFaqs";

type MediumPost = { title: string; link: string; pubDate?: string };

type Project = {
  title: string;
  image: string;
  /** Leave out when the client site is no longer online. */
  url?: string;
  summary: string;
  tags: Array<"Web" | "Mobile" | "Performance" | "Design" | "AI" | "Shopify">;
  houseProduct?: boolean;
};

const projectsData: ReadonlyArray<Project> = [
  {
    title: "crayoneditor.com",
    image: "/landing-images/crayoneditor-com.png",
    url: "/crayon-editor",
    summary:
      "House product used by real creators: AI design & video studio. Prototyped on Lovable, then migrated to self-hosted Supabase + Postgres. SEO-friendly Next.js web app, React Native for Android & iOS, cloud sync, templates, timeline editing, and AI Magic Studio.",
    tags: ["Web", "Mobile", "AI", "Performance"],
    houseProduct: true,
  },
  {
    title: "newmedimmediatecare.com",
    image: "/landing-images/newmedimmediatecare-com.png",
    url: "https://newmedimmediatecare.com",
    summary:
      "Full end-to-end design and development for a multi-location urgent care brand: clinic booking flows, locations, services, insurance/pricing, and conversion-focused UX for Hoffman Estates, Rolling Meadows, and Mount Prospect.",
    tags: ["Web", "Design", "Performance"],
  },
  {
    title: "artofthepossibleagency.com",
    image: "/landing-images/artofthepossibleagency-com.png",
    url: "https://artofthepossibleagency.com",
    summary: "Agency site enhancements and performance-focused rebuild.",
    tags: ["Web", "Performance"],
  },
  {
    title: "saleshero.dk",
    image: "/landing-images/saleshero-dk.png",
    url: "https://saleshero.dk",
    summary: "B2B site performance revamp with Next.js and analytics.",
    tags: ["Web", "Performance"],
  },
  {
    title: "ferjeappen.no",
    image: "/landing-images/ferjeappen-no.webp",
    url: "https://www.ferjeappen.no",
    summary: "Ferry trip registration and payment app for business customers and members in Norway, built with Next.js and Supabase.",
    tags: ["Web"],
  },
  {
    title: "mypure.co.uk",
    image: "/landing-images/mypure-co-uk.webp",
    url: "https://www.mypure.co.uk",
    summary: "Magento to Shopify migration for a UK natural beauty store with 5,000+ products. Delivered with Wow Group.",
    tags: ["Web", "Shopify"],
  },
  {
    title: "owliver.ai",
    image: "/landing-images/owliver-ai.webp",
    url: "https://www.owliver.ai",
    summary: "AI self-study platform that turns course materials into a workspace to learn and practise.",
    tags: ["Web", "Mobile", "AI"],
  },
  {
    title: "ASC Sunstone",
    image: "/landing-images/asc-sunstone.webp",
    url: "https://sunstone-website-chi.vercel.app",
    summary: "Next.js + Supabase build for ASC Sunstone's PCB manufacturing site.",
    tags: ["Web"],
  },
  {
    title: "hyvv.io",
    image: "/landing-images/hyvv-io.png",
    summary: "Marketing site and CMS integration with editorial workflow.",
    tags: ["Web"],
  },
  {
    title: "butterflye.io",
    image: "/landing-images/butterflye-io.png",
    summary: "Design system and frontend component library.",
    tags: ["Web", "Design"],
  },
  {
    title: "shidosha.io",
    image: "/landing-images/shidosha-io.png",
    summary: "Website for a platform that connects people with expert guidance.",
    tags: ["Web", "Design"],
  },
] as const;

const featuredTitles = ["crayoneditor.com", "mypure.co.uk", "newmedimmediatecare.com", "ferjeappen.no"];

const services = [
  { t: "Lovable to Supabase", d: "Database, auth, storage and security rules moved to a Supabase project you own.", href: "/lovable-to-supabase" },
  { t: "Web and mobile apps", d: "Next.js and React Native products with shared architecture and fast iteration.", href: "/services" },
  { t: "Shopify stores", d: "New builds, custom features, and migrations from platforms like Magento.", href: "/services" },
  { t: "AI products", d: "AI features inside web apps and SaaS products, from first version to production.", href: "/ai-mvp-to-production" },
  { t: "Automation", d: "n8n workflows and CRM integrations that take manual work off your team.", href: "/services" },
  { t: "White-label team", d: "Extra delivery capacity for agencies, working under your brand.", href: "/contact" },
];

const formatDate = (value?: string) => {
  const d = value ? new Date(value) : null;
  return d && !Number.isNaN(d.getTime())
    ? d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
    : "";
};

const linkProps = (url: string) =>
  url.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};

const HomePage = ({ medium }: { medium: MediumPost[] }) => {
  const siteUrl = "https://www.websrc.uk";
  const homeTitle = "WEBSRC | Lovable to Supabase Migration, AI Apps, and Automation";
  const homeDescription =
    "WEBSRC migrates Lovable Cloud to Supabase, then builds production AI apps and automation. Led by Mohammed Poolwala (Forward Deployed AI Engineering). Own your backend: database, auth, storage, and RLS. Free migration audit.";
  const ogImage = `${siteUrl}/landing-images/crayoneditor-com.png`;
  const featured = featuredTitles.map((title) => projectsData.find((p) => p.title === title)!);
  const others = projectsData.filter((p) => !featuredTitles.includes(p.title));

  return (
    <Layout>
      <Head>
        <title>{homeTitle}</title>
        <meta name="description" content={homeDescription} />
        <meta name="keywords" content="WEBSRC, lovable to supabase, lovable to supabase migration, migrate lovable cloud to supabase, lovable backend migration, supabase developer, AI web apps, n8n automation, React Next.js agency, Forward Deployed AI Engineering, Mohammed Poolwala" />
        <meta name="author" content="Mohammed Poolwala" />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta name="theme-color" content="#f8fbff" />
        <link rel="canonical" href={siteUrl} />

        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_GB" />
        <meta property="og:site_name" content="WEBSRC" />
        <meta property="og:title" content={homeTitle} />
        <meta property="og:description" content={homeDescription} />
        <meta property="og:url" content={siteUrl} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:alt" content="Crayon Editor — WEBSRC house product on web and mobile" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={homeTitle} />
        <meta name="twitter:description" content={homeDescription} />
        <meta name="twitter:image" content={ogImage} />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "WEBSRC",
              url: siteUrl,
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: "WEBSRC",
              url: siteUrl,
              image: ogImage,
              description: homeDescription,
              sameAs: [
                "https://www.linkedin.com/in/mohammed-poolwala-41621896/",
                "https://www.upwork.com/freelancers/~0127aaf7f87ebb7377",
                "https://github.com/Mohammed-Poolwla",
              ],
              areaServed: "Worldwide",
              founder: {
                "@type": "Person",
                name: "Mohammed Poolwala",
                jobTitle: "Forward Deployed AI Engineering",
                url: "https://www.websrc.uk/about",
              },
              serviceType: [
                "Lovable to Supabase migration",
                "Lovable Cloud to Supabase migration",
                "AI-powered web app development",
                "n8n workflow automation",
                "React and Next.js engineering",
                "Mobile app development",
                "Shopify development and migration",
                "White-label development for agencies",
              ],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({ "@context": "https://schema.org", ...faqSchema(generalFaqs) }),
          }}
        />
      </Head>

      <section className="band-cyan hero">
        <div className="hero-text">
          <h1 className="display">We move Lovable apps to Supabase, then build what comes next.</h1>
          <p className="mt-7 max-w-[34rem] text-lg text-body sm:text-xl">
            WEBSRC is a development team for founders who need to own their backend, and for agencies
            who need more hands. Web and mobile apps, Shopify stores and AI automation.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="#audit" className="btn-primary">Get a free migration audit</Link>
            <Link href="#projects" className="btn-ghost-light">See our work</Link>
          </div>
        </div>

        <div className="hero-art">
          <svg viewBox="0 0 700 640" aria-hidden="true" preserveAspectRatio="none">
            <path d="M60 700 V400 M150 300 V172 L222 100 H300" fill="none" stroke="#06224a" strokeWidth="22" />
            <path d="M300 470 V500 L362 562 H500 M600 400 V300 M600 100 V-40" fill="none" stroke="#06224a" strokeWidth="22" />
          </svg>
          <Link href="https://www.mypure.co.uk" {...linkProps("https://www.mypure.co.uk")} className="left-[36%] top-[5%] h-[45%] w-[72%]">
            <Image src="/landing-images/mypure-co-uk.webp" alt="MyPure Shopify store" width={1600} height={1000} priority sizes="50vw" />
          </Link>
          <Link href="/crayon-editor" className="left-0 top-[41%] h-[36%] w-[60%]">
            <Image src="/landing-images/crayoneditor-com.png" alt="Crayon Editor, our own design studio" width={1024} height={509} priority sizes="40vw" />
          </Link>
          <Link href="https://newmedimmediatecare.com" {...linkProps("https://newmedimmediatecare.com")} className="left-[66%] top-[56%] h-[38%] w-[40%]">
            <Image src="/landing-images/newmedimmediatecare-com.png" alt="NewMed Immediate Care website" width={1600} height={1600} sizes="30vw" />
          </Link>
          <svg viewBox="0 0 700 640" aria-hidden="true" preserveAspectRatio="none" className="pointer-events-none">
            {[[252, 100, "#ffffff"], [150, 262, "#ff5a2b"], [462, 562, "#ffffff"]].map(([x, y, fill]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="24" fill={String(fill)} stroke="#06224a" strokeWidth="16" />
            ))}
          </svg>
        </div>
      </section>

      <section id="projects" className="band">
        <div className="wrap py-20 sm:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="heading">Work that is out in the world</h2>
            <p className="max-w-sm text-body">Over 13 years in software and more than 15 launches, for clients in the UK, Norway, Denmark and the US.</p>
          </div>

          <div className="mt-12 grid gap-x-8 gap-y-16 lg:grid-cols-12">
            {featured.map((p, i) => (
              <article key={p.title} className={i === 0 || i === 3 ? "lg:col-span-7" : "lg:col-span-5"}>
                <a href={p.url} {...linkProps(p.url!)} className="shot h-[260px] sm:h-[420px]" tabIndex={-1} aria-hidden="true">
                  <Image src={p.image} alt="" width={1600} height={1000} sizes="(min-width: 1024px) 60vw, 100vw" />
                </a>
                <h3 className="heading-sm mt-5">{p.title}</h3>
                <p className="mt-2 max-w-[38rem] text-body">{p.summary}</p>
                <Link href={p.url!} {...linkProps(p.url!)} className="text-link mt-3 inline-block">
                  {p.houseProduct ? "Read the case study" : `Visit ${p.title}`}
                </Link>
              </article>
            ))}
          </div>

          <h3 className="heading-sm mt-24">More projects</h3>
          <ul className="mt-6">
            {others.map((p) => (
              <li key={p.title} className="grid items-center gap-x-8 gap-y-2 border-t-2 border-ink py-5 sm:grid-cols-[minmax(0,1fr)_150px] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_190px]">
                <h4 className="text-xl font-bold [overflow-wrap:anywhere] sm:text-2xl">
                  {p.url ? (
                    <Link href={p.url} {...linkProps(p.url)} className="underline decoration-2 underline-offset-4 hover:decoration-signal">{p.title}</Link>
                  ) : (
                    p.title
                  )}
                </h4>
                <p className="text-body sm:col-start-1 lg:col-start-2">{p.summary}</p>
                <div className="shot hidden h-[100px] sm:col-start-2 sm:row-span-2 sm:row-start-1 sm:block lg:col-start-3 lg:row-span-1">
                  <Image src={p.image} alt={`${p.title} screenshot`} width={380} height={200} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band-cyan">
        <div className="wrap grid gap-12 py-20 sm:py-28 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <div>
            <h2 className="heading">What you can hand to us</h2>
            <Link href="/services" className="text-link mt-6 inline-block">All services</Link>
          </div>
          <ul>
            {services.map((s) => (
              <li key={s.t} className="border-t-2 border-ink">
                <Link href={s.href} className="group grid gap-x-8 gap-y-1 py-6 sm:grid-cols-2">
                  <h3 className="heading-sm group-hover:underline group-hover:decoration-4 group-hover:underline-offset-4">{s.t}</h3>
                  <p className="text-body">{s.d}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {medium.length > 0 && (
        <section className="band">
          <div className="wrap py-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="heading-sm">Written by Mohammed</h2>
              <a href="https://medium.com/@mohammed.poolwala_1888" target="_blank" rel="noopener noreferrer" className="text-link">More on Medium</a>
            </div>
            <div className="mt-8 grid gap-8 md:grid-cols-3">
              {medium.slice(0, 3).map((p) => (
                <a key={p.link} href={p.link} target="_blank" rel="noopener noreferrer" className="cell group">
                  <h3 className="group-hover:underline group-hover:underline-offset-4">{p.title}</h3>
                  <p>{formatDate(p.pubDate)}</p>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="band-mist" id="faq">
        <div className="wrap grid gap-12 py-20 sm:py-28 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <div>
            <h2 className="heading">Questions people ask first</h2>
            <Link href="/contact" className="text-link mt-6 inline-block">Ask us something else</Link>
          </div>
          <FaqAccordion items={generalFaqs} />
        </div>
      </section>

      <section className="band-ink" id="audit">
        <div className="wrap grid gap-12 py-20 sm:py-28 lg:grid-cols-2">
          <div className="flex flex-col">
            <h2 className="heading">Start your free Lovable Cloud to Supabase audit</h2>
            <p className="mt-5 max-w-lg text-lg text-body">
              Send your email and, if you like, your app URL. We reply with the lock-in risks, what has to move, and a scoped plan.
            </p>
            <p className="mb-8 mt-4">
              <Link href="/migrate-lovable-cloud-to-supabase-for-free" className="text-link">
                Can you migrate Lovable Cloud to Supabase for free?
              </Link>
            </p>
            <div className="mt-auto"><WhatsAppAuditCard /></div>
          </div>
          <MigrationForm formSubject="Homepage Free Audit" submitLabel="Get my free audit" compact />
        </div>
      </section>
    </Layout>
  );
};

export default HomePage;

export async function getStaticProps() {
  const feedUrl = "https://medium.com/feed/@mohammed.poolwala_1888";
  let medium: MediumPost[] = [];
  try {
    const res = await fetch(feedUrl, { headers: { Accept: "application/rss+xml, application/xml, text/xml" } });
    const xml = await res.text();
    const items = xml.split("<item>").slice(1).map((chunk) => "<item>" + chunk);
    medium = items
      .slice(0, 3)
      .map((item) => {
        const get = (tag: string) => {
          const m = item.match(new RegExp(`<${tag}>([\\s\\S]*?)<\\/${tag}>`));
          return m ? m[1].replace(/<!\[CDATA\[/g, "").replace(/\]\]>/g, "").trim() : "";
        };
        return {
          title: get("title"),
          link: get("link"),
          pubDate: get("pubDate"),
        } as MediumPost;
      })
      .filter((p) => p.title && p.link);
  } catch (_) {
    medium = [];
  }

  return { props: { medium }, revalidate: 3600 };
}
