import Head from "next/head";
import Link from "next/link";
import ArchitectureDiagram from "@/components/migration/ArchitectureDiagram";
import Layout from "@/components/layout";
import FaqAccordion from "@/components/migration/FaqAccordion";
import MigrationForm, { WhatsAppAuditCard } from "@/components/migration/MigrationForm";
import { SITE_URL, servicePages } from "@/lib/services";
import type { ServicePageConfig } from "@/lib/services/types";
import { bookHref } from "@/lib/booking";
import { ArrowRight, Shield, Users, Wrench } from "lucide-react";

function HighlightPriceText({ text }: { text: string }) {
  // Keep "from / starting from $399" together so it never reads as a fixed flat fee.
  const parts = text.split(/((?:starting from|start from|from)\s+\$399(?:\s*USD)?|\$399(?:\s*USD)?)/gi);
  return (
    <>
      {parts.map((part, index) =>
        /\$399/i.test(part) ? (
          <span key={`price-${index}`} className="price-highlight">
            {part}
          </span>
        ) : (
          <span key={`text-${index}`}>{part}</span>
        )
      )}
    </>
  );
}

export default function ServiceLandingPage({ config }: { config: ServicePageConfig }) {
  const pageUrl = `${SITE_URL}/${config.slug}`;
  const related = config.relatedSlugs
    .map((slug) => servicePages[slug])
    .filter(Boolean)
    .slice(0, 6);
  const priceAmount = config.pricing?.minPrice
    ? `$${config.pricing.minPrice}`
    : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
          {
            "@type": "ListItem",
            position: 3,
            name: config.navLabel,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "ProfessionalService",
        name: "WEBSRC",
        url: SITE_URL,
        description: config.description,
        areaServed: "Worldwide",
        sameAs: [
          "https://www.linkedin.com/in/mohammed-poolwala-41621896/",
          "https://github.com/Mohammed-Poolwla",
        ],
        founder: {
          "@type": "Person",
          name: "Mohammed Poolwala",
          jobTitle: "Forward Deployed AI Engineering",
          url: `${SITE_URL}/about`,
        },
        serviceType: config.schemaServiceType,
        email: "info@websrc.uk",
        priceRange: "$$",
      },
      {
        "@type": "Service",
        name: config.navLabel,
        alternateName: config.schemaAlternateNames,
        provider: {
          "@type": "Organization",
          name: "WEBSRC",
          url: SITE_URL,
          email: "info@websrc.uk",
        },
        description: config.description,
        url: pageUrl,
        areaServed: "Worldwide",
        serviceType: config.schemaServiceType[0],
        category: "Software consulting",
        offers: config.pricing
          ? {
              "@type": "AggregateOffer",
              name: `${config.navLabel} starting price`,
              lowPrice: String(config.pricing.minPrice ?? 399),
              priceCurrency: config.pricing.currency || "USD",
              offerCount: "1",
              availability: "https://schema.org/InStock",
              url: pageUrl,
              description: config.pricing.note,
            }
          : {
              "@type": "Offer",
              name: config.primaryCta,
              price: "0",
              priceCurrency: "USD",
              availability: "https://schema.org/InStock",
              url: `${pageUrl}#audit`,
              description: config.auditIntro,
            },
      },
      {
        "@type": "HowTo",
        name: config.processTitle,
        description: config.processIntro,
        step: config.processSteps.map((step, index) => ({
          "@type": "HowToStep",
          position: index + 1,
          name: step.title,
          text: step.body,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: config.faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: config.title,
        description: config.description,
        isPartOf: { "@type": "WebSite", name: "WEBSRC", url: SITE_URL },
        about: { "@type": "Thing", name: config.navLabel },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${SITE_URL}/landing-images/saleshero-dk.png`,
        },
        inLanguage: "en-GB",
      },
    ],
  };

  return (
    <Layout>
      <Head>
        <title>{config.title}</title>
        <meta name="description" content={config.description} />
        <meta name="keywords" content={config.keywords} />
        <meta name="author" content="Mohammed Poolwala" />
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <meta name="theme-color" content="#f8fbff" />
        <link rel="canonical" href={pageUrl} />

        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_GB" />
        <meta property="og:site_name" content="WEBSRC" />
        <meta property="og:title" content={config.title} />
        <meta property="og:description" content={config.description} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={`${SITE_URL}/landing-images/saleshero-dk.png`} />
        <meta property="og:image:width" content="1600" />
        <meta property="og:image:height" content="1000" />
        <meta property="og:image:alt" content={`${config.navLabel} by WEBSRC`} />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={config.title} />
        <meta name="twitter:description" content={config.description} />
        <meta name="twitter:image" content={`${SITE_URL}/landing-images/saleshero-dk.png`} />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Head>

      <nav className="border-b border-[#d9e2ec] bg-white" aria-label="Breadcrumb">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-6 py-3 text-xs text-body">
          <Link href="/" className="transition-colors hover:text-[#0b1f3a]">
            Home
          </Link>
          <span aria-hidden>/</span>
          <Link href="/services" className="transition-colors hover:text-[#0b1f3a]">
            Services
          </Link>
          <span aria-hidden>/</span>
          <span className="font-medium text-ink">{config.navLabel}</span>
        </div>
      </nav>

      <section className="band-cyan">

        <div className="wrap pb-20 pt-16 sm:pb-28 sm:pt-20">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="label">{config.tagline}</p>
              <h1 className="mt-3 display lg:!text-[3.5rem]">
                {config.h1}
              </h1>
              <p className="mt-6 max-w-xl text-base text-body sm:text-lg">
                <HighlightPriceText text={config.heroBody} />
              </p>

              {config.pricing ? (
                <div className="mt-8 max-w-xl border-l-[10px] border-ink pl-5">
                  <p className="heading-sm">
                    Starting from {priceAmount || config.pricing.amountLabel} {config.pricing.currency || "USD"}
                  </p>
                  <p className="mt-1 text-body">{config.pricing.note}</p>
                </div>
              ) : null}

              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#audit" className="btn-primary">
                  Get Free Migration Audit
                </a>
                <Link href={bookHref()} className="btn-ghost-light">
                  Book Appointment
                </Link>
              </div>

            </div>

            <ArchitectureDiagram steps={config.architectureSteps} />
          </div>
        </div>
      </section>

      <section className="band-ink" aria-label="What you can count on">
        <ul className="wrap flex flex-wrap gap-x-10 gap-y-3 py-6 font-semibold">
          {config.trustBadges.map((badge) => (
            <li key={badge} className="flex items-center gap-3">
              <span className="h-3 w-3 rounded-full bg-brand" aria-hidden />
              {badge}
            </li>
          ))}
        </ul>
      </section>

      {config.hookSection ? (
        <section className="band" id="outcomes">
          <div className="wrap py-20 sm:py-24">
            <div className="max-w-2xl">
              <p className="label">{config.hookSection.eyebrow}</p>
              <h2 className="mt-3 heading">{config.hookSection.title}</h2>
              <p className="mt-4 text-body">{config.hookSection.intro}</p>
            </div>
            <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {config.hookSection.items.map((item) => (
                <article
                  key={item.title}
                  className="cell"
                >
                  <h3 className="text-lg font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2 text-base text-body">{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="band-mist" id="why">
        <div className="wrap py-20 sm:py-24">
          <div className="max-w-2xl">
            <p className="label">{config.problemEyebrow}</p>
            <h2 className="mt-3 heading">{config.problemTitle}</h2>
            <p className="mt-4 text-body">{config.problemIntro}</p>
          </div>

          <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {config.problems.map((p) => {
              return (
                <article
                  key={p.title}
                  className="cell"
                >
                  <h3 className="text-base font-semibold text-ink">{p.title}</h3>
                  <p className="mt-2 text-base text-body">{p.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="band" id="scope">
        <div className="wrap py-20 sm:py-24">
          <div className="max-w-2xl">
            <p className="label">{config.mapEyebrow}</p>
            <h2 className="mt-3 heading">{config.mapTitle}</h2>
            <p className="mt-4 text-body">{config.mapIntro}</p>
          </div>

          <div className="mt-12 grid lg:grid-cols-2">
            <div className="band-mist p-6 sm:p-10">
              <h3 className="heading-sm">{config.fromLabel}</h3>
              <ul className="ticks mt-6">
                {config.fromStack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="band-ink p-6 sm:p-10">
              <h3 className="heading-sm flex items-center gap-4">
                <ArrowRight className="h-8 w-8 shrink-0 text-link" aria-hidden />
                {config.toLabel}
              </h3>
              <ul className="ticks mt-6">
                {config.toStack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {config.migrateCards.map((card) => {
              return (
                <article key={card.title} className="cell">
                  <h3 className="text-lg font-semibold text-ink">{card.title}</h3>
                  {card.items && (
                    <ul className="mt-3 space-y-1.5">
                      {card.items.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-base text-body">
                          <span className="h-1 w-1 bg-cyan-300" aria-hidden />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="band-mist" id="services">
        <div className="wrap py-20 sm:py-24">
          <div className="max-w-2xl">
            <p className="label">{config.servicesEyebrow}</p>
            <h2 className="mt-3 heading">{config.servicesTitle}</h2>
            <p className="mt-4 text-body">{config.servicesIntro}</p>
          </div>
          <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {config.servicesIncluded.map((s) => (
              <article
                key={s.title}
                className="cell"
              >
                <h3 className="text-lg font-semibold text-ink">{s.title}</h3>
                <p className="mt-2 text-base text-body">{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band-cyan" id="process">
        <div className="wrap py-20 sm:py-24">
          <div className="max-w-2xl">
            <p className="label">{config.processEyebrow}</p>
            <h2 className="mt-3 heading">{config.processTitle}</h2>
            <p className="mt-4 text-body">{config.processIntro}</p>
          </div>

          <ol className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2 xl:grid-cols-3">
            {config.processSteps.map((step) => (
              <li key={step.n} className="cell">
                <h3 className="mt-2 text-lg font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-base text-body">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band" id="why-websrc">
        <div className="wrap py-20 sm:py-24">
          <div className="max-w-2xl">
            <p className="label">{config.whyEyebrow}</p>
            <h2 className="mt-3 heading">{config.whyTitle}</h2>
            <p className="mt-4 text-body">{config.whyIntro}</p>
          </div>
          <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {config.whyPoints.map((w) => {
              return (
                <article key={w.title} className="cell">
                  <h3 className="mt-3 text-lg font-semibold text-ink">{w.title}</h3>
                  <p className="mt-2 text-base text-body">{w.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="band-mist" id="deliverables">
        <div className="wrap py-20 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <p className="label">{config.deliverablesEyebrow}</p>
              <h2 className="mt-3 heading">{config.deliverablesTitle}</h2>
              <p className="mt-4 text-body">{config.deliverablesIntro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#audit" className="btn-primary">
                  Get Free Migration Audit
                </a>
                <Link href={bookHref()} className="btn-ghost-light">
                  Book Appointment
                </Link>
              </div>
            </div>
            <ul className="ticks">
              {config.deliverables.map((d) => (
                <li key={d} className="font-semibold">{d}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="band" id="faq">
        <div className="relative mx-auto max-w-3xl px-6 py-20 sm:py-24">
          <div>
            <p className="label">{config.faqEyebrow}</p>
            <h2 className="mt-3 heading">{config.faqTitle}</h2>
            <p className="mt-4 text-body">{config.faqIntro}</p>
          </div>
          <div className="mt-10">
            <FaqAccordion items={config.faqs} />
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="band" id="related">
          <div className="wrap pb-20">
            <h2 className="heading-sm">Related services</h2>
            <p className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
              {related.map((page) => (
                <Link key={page.slug} href={`/${page.slug}`} className="text-link">
                  {page.navLabel}
                </Link>
              ))}
              {config.slug === "lovable-to-supabase" || config.slug === "lovable-migration" ? (
                <Link href="/migrate-lovable-cloud-to-supabase-for-free" className="text-link">
                  Can you migrate Lovable Cloud to Supabase for free?
                </Link>
              ) : null}
            </p>
          </div>
        </section>
      )}

      <section className="band-ink" id="audit">
        <div className="wrap py-20 sm:py-24">
          <div className="max-w-3xl">
            <p className="label">{config.auditEyebrow || "Get started"}</p>
            <h2 className="mt-3 heading">{config.auditTitle}</h2>
            <p className="mt-4 text-body">
              <HighlightPriceText text={config.auditIntro} />
            </p>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <WhatsAppAuditCard />
            <MigrationForm formSubject={config.formSubject} submitLabel="Get My Free Audit" compact />
          </div>
          <ul className="mt-8 grid gap-3 text-base text-body sm:grid-cols-3">
            <li className="flex items-center gap-2">
              <Users className="h-4 w-4 text-link" aria-hidden />
              {config.auditBullets[0]}
            </li>
            <li className="flex items-center gap-2">
              <Wrench className="h-4 w-4 text-link" aria-hidden />
              {config.auditBullets[1]}
            </li>
            <li className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-link" aria-hidden />
              {config.auditBullets[2]}
            </li>
          </ul>
        </div>
      </section>

      <section className="band-cyan">
        <div className="relative wrap py-24">
          <p className="label">{config.finalEyebrow}</p>
          <h2 className="mt-4 max-w-3xl heading">
            {config.finalTitle}
          </h2>
          <p className="mt-5 max-w-2xl text-body">
            <HighlightPriceText text={config.finalBody} />
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#audit" className="btn-primary">
              Get Free Migration Audit
            </a>
            <Link href={bookHref()} className="btn-ghost-light">
              Book Appointment
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
