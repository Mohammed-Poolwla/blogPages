/* eslint-disable @next/next/no-sync-scripts */
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import Layout from "@/components/layout";
import MigrationForm, { WhatsAppAuditCard } from "@/components/migration/MigrationForm";
import { useMemo, useState } from "react";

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

const HomePage = ({ medium }: { medium: MediumPost[] }) => {
  const siteUrl = "https://www.websrc.uk";
  const homeTitle = "WEBSRC | Lovable to Supabase Migration, AI Apps, and Automation";
  const homeDescription =
    "WEBSRC migrates Lovable Cloud to Supabase, then builds production AI apps and automation. Led by Mohammed Poolwala (Forward Deployed AI Engineering). Own your backend: database, auth, storage, and RLS. Free migration audit.";
  const ogImage = `${siteUrl}/landing-images/crayoneditor-com.png`;
  const filters = ["All", "Web", "Mobile", "Performance", "Design", "AI", "Shopify"] as const;
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");

  const filteredProjects = useMemo(() => {
    if (filter === "All") return projectsData;
    return projectsData.filter((p) => p.tags.includes(filter as Project["tags"][number]));
  }, [filter]);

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
      </Head>

      <section className="parallax-hero">
        <div className="parallax-layer layer-grid" />
        <div className="parallax-layer layer-glow" />
        <div className="parallax-layer layer-rings" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 text-xs tracking-wide text-sky-700">
                <span className="h-2 w-2 rounded-full bg-cyan-300" />
                Full service digital engineering
              </div>
              <h1 className="mt-6 text-5xl font-black leading-[1.05] tracking-tight text-slate-900 sm:text-6xl">
                <span className="brand-gradient">WEBSRC</span>
                <span className="mt-3 block text-xl font-semibold tracking-tight text-slate-600 sm:text-2xl">
                  Build production apps that convert.
                </span>
              </h1>
              <p className="mt-7 max-w-xl text-base text-slate-600 sm:text-lg">
                Lovable to Supabase specialists for founders who need to own their backend.
                We also build web and mobile apps, Shopify stores, and AI automation, and work as a
                white-label development team for agencies.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {["A/B Tested", "Core Web Vitals", "AI-Assisted", "System Design"].map((item) => (
                  <span key={item} className="science-chip">
                    {item}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-xs text-sky-700/90 tracking-[0.18em]">
                PERFORMANCE + USABILITY + AUTOMATION = SCALABLE DIGITAL OUTCOMES
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="#audit" className="btn-primary">
                  Get Free Migration Audit
                </Link>
                <Link href="/lovable-to-supabase" className="btn-ghost-light">
                  Lovable to Supabase
                </Link>
              </div>
              <div className="mt-10 grid max-w-xl grid-cols-3 gap-3 text-center text-sm">
                <div className="glass-tile py-3">
                  <div className="text-lg font-semibold text-slate-900">15+</div>
                  <div className="text-slate-600">Launches</div>
                </div>
                <div className="glass-tile py-3">
                  <div className="text-lg font-semibold text-slate-900">13+</div>
                  <div className="text-slate-600">Years</div>
                </div>
                <div className="glass-tile py-3">
                  <div className="text-lg font-semibold text-slate-900">95+</div>
                  <div className="text-slate-600">CWV</div>
                </div>
              </div>
            </div>

            <Link href="/crayon-editor" className="glass-panel block overflow-hidden">
              <div className="relative h-80 sm:h-96">
                <Image
                  src="/landing-images/crayoneditor-com.png"
                  alt="Crayon Editor — WEBSRC house product"
                  width={1600}
                  height={1000}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="mb-1 text-xs uppercase tracking-[0.2em] !text-sky-200">House Product</p>
                  <h3 className="text-2xl font-semibold text-[#ffffff]">crayoneditor.com</h3>
                  <p className="text-sm text-[#e2e8f0]">
                    Lovable → self-hosted Supabase · Next.js · React Native · live users
                  </p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="parallax-break">
        <div className="parallax-layer layer-lines" />
        <div className="relative mx-auto grid max-w-7xl gap-6 px-6 py-20 sm:grid-cols-3">
          <div className="glass-tile p-6">
            <div className="mb-2 text-3xl font-black text-sky-700">01</div>
            <p className="text-sm text-slate-600">Strategy first architecture to reduce complexity before code.</p>
          </div>
          <div className="glass-tile p-6">
            <div className="mb-2 text-3xl font-black text-sky-700">02</div>
            <p className="text-sm text-slate-600">Clear, focused design that guides visitors to the next step.</p>
          </div>
          <div className="glass-tile p-6">
            <div className="mb-2 text-3xl font-black text-sky-700">03</div>
            <p className="text-sm text-slate-600">Fast handoff pipelines with measurable technical outcomes.</p>
          </div>
        </div>
      </section>

      <section id="projects" className="parallax-deep-section">
        <div className="parallax-layer layer-grid" />
        <div className="parallax-layer layer-lines" />
        <div className="relative mx-auto max-w-7xl px-6 py-20">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-3xl font-bold text-slate-900">Selected Work</h2>
            <div className="flex flex-wrap gap-2">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`rounded-full border px-3 py-1 text-sm transition-colors ${
                    filter === f
                      ? "border-cyan-300/70 bg-cyan-300/20 text-sky-700"
                      : "border-slate-500/50 bg-transparent text-slate-600 hover:border-slate-300 hover:text-slate-900"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((p, idx) => (
              <article
                key={p.title}
                className={`${idx === 0 ? "sm:col-span-2 lg:col-span-2" : ""} group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg`}
              >
                <div className={`${idx === 0 ? "h-72" : "h-52"} relative overflow-hidden bg-slate-100`}>
                  <Image
                    src={p.image}
                    alt={p.title}
                    width={1600}
                    height={1000}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <div className="mb-3 flex flex-wrap gap-2">
                    {p.houseProduct && (
                      <span className="rounded-full border border-cyan-200 bg-cyan-50 px-2.5 py-0.5 text-xs font-semibold text-sky-800">
                        House Product
                      </span>
                    )}
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">{p.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{p.summary}</p>
                  {p.houseProduct && (
                    <p className="mt-3 text-xs leading-5 text-slate-500">
                      Stack: Next.js · Postgres · self-hosted Supabase · React Native (Android + iOS) · SEO-ready
                    </p>
                  )}
                  {p.url ? (
                    <Link
                      href={p.url}
                      {...(p.url.startsWith("http")
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="mt-4 inline-flex text-sm font-medium text-sky-700 transition-colors hover:text-sky-800"
                    >
                      {p.houseProduct ? "View case study →" : "Open project →"}
                    </Link>
                  ) : (
                    <p className="mt-4 text-sm text-slate-500">Client project</p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="parallax-light parallax-light-section">
        <div className="parallax-layer layer-light-dots" />
        <div className="relative mx-auto max-w-7xl px-6 py-20">
          <div className="mb-10 max-w-2xl">
            <h2 className="text-3xl font-bold text-[#0b1530]">What WEBSRC Delivers</h2>
            <p className="mt-3 text-slate-700">
              WEBSRC builds high-performance digital products, AI-powered web applications, Shopify stores,
              automation workflows, mobile app experiences, and scalable backend systems designed for growth,
              conversions, and long-term business impact.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { t: "AI Product Development", d: "AI-enabled web apps, SaaS MVPs, and intelligent feature delivery." },
              { t: "Automation Systems", d: "n8n workflows, CRM integrations, and operations automation at scale." },
              { t: "Mobile + Web Platforms", d: "React Native and Next.js products with shared architecture and fast iteration." },
              { t: "Shopify Stores", d: "New Shopify builds, custom features, and migrations from platforms like Magento." },
              { t: "White-Label Development", d: "Extra delivery capacity for agencies, working under your brand." },
              { t: "Performance + Growth", d: "Reliable engineering, Core Web Vitals, analytics, and content systems for long-term growth." },
            ].map((s) => (
              <div key={s.t} className="rounded-2xl border border-slate-200 bg-white/80 p-6 backdrop-blur-sm">
                <h3 className="mb-2 text-lg font-semibold text-[#0b1530]">{s.t}</h3>
                <p className="text-sm text-slate-700">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="parallax-deep-section">
        <div className="parallax-layer layer-grid" />
        <div className="parallax-layer layer-glow-soft" />
        <div className="relative mx-auto max-w-7xl px-6 py-20">
          <div className="rounded-2xl border border-cyan-300/20 bg-cyan-400/5 p-8">
            <h2 className="text-2xl font-bold text-slate-900">From Medium</h2>
            <p className="mt-2 text-sm text-slate-600">Thoughts on engineering, product and growth.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {(medium || []).slice(0, 3).map((p) => (
                <a
                  key={p.link}
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:bg-slate-50"
                >
                  <div className="text-xs text-slate-400">{p.pubDate || ""}</div>
                  <div className="mt-1 text-sm font-semibold text-slate-900">{p.title}</div>
                </a>
              ))}
            </div>
            <Link
              href="https://medium.com/@mohammed.poolwala_1888"
              target="_blank"
              className="mt-6 inline-flex text-sm font-medium text-sky-700 hover:text-sky-700"
            >
              Follow Medium →
            </Link>
          </div>
        </div>
      </section>

      <section className="parallax-cta" id="audit">
        <div className="parallax-layer layer-grid" />
        <div className="relative mx-auto max-w-7xl px-6 py-20 sm:py-24">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-700">Free audit</p>
            <h2 className="mt-3 text-3xl font-black leading-tight text-slate-900 sm:text-5xl">
              Start your free Lovable Cloud to Supabase audit
            </h2>
            <p className="mt-4 max-w-2xl text-slate-600">
              Email plus optional app URL. We reply with lock-in risks, what has to move, and a scoped plan. Or chat now on WhatsApp.{" "}
              <Link href="/migrate-lovable-cloud-to-supabase-for-free" className="font-semibold text-sky-800 hover:underline">
                Can you migrate Lovable Cloud to Supabase for free?
              </Link>
            </p>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <WhatsAppAuditCard />
            <MigrationForm
              formSubject="Homepage Free Audit"
              submitLabel="Get My Free Audit"
              compact
            />
          </div>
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
