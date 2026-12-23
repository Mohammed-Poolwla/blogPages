import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Layout from '@/components/layout';

export default function ContactPage() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form).entries())),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('sent');
      form.reset();
    } catch {
      setStatus('error');
    }
  }

  return (
    <Layout>
      <Head>
        <title>Contact - WEBSRC</title>
        <meta
          name="description"
          content="Contact WEBSRC for Lovable to Supabase migrations, AI apps, automation, product engineering, or book a consultation."
        />
        <meta name="author" content="Mohammed Poolwala" />
        <link rel="canonical" href="https://www.websrc.uk/contact" />
        <meta property="og:title" content="Contact - WEBSRC" />
        <meta
          property="og:description"
          content="Contact WEBSRC for Lovable to Supabase migrations, AI apps, automation, product engineering, or book a consultation."
        />
        <meta property="og:url" content="https://www.websrc.uk/contact" />
        <meta property="og:type" content="website" />
      </Head>
      <section className="band-cyan">
        <div className="wrap grid gap-12 py-16 sm:py-24 lg:grid-cols-2">
          <div>
            <h1 className="display">Tell us what you need built.</h1>
            <p className="mt-6 max-w-lg text-lg text-body">
              Two or three lines are enough. You can also write to{" "}
              <a className="text-link" href="mailto:info@websrc.uk">info@websrc.uk</a>.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/book" className="btn-primary">Book a call</Link>
              <a
                href="https://wa.me/918109041335?text=Hi%20WEBSRC%2C%20I%20need%20help%20with%20my%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-light"
              >
                Message on WhatsApp
              </a>
            </div>
          </div>
          <form className="sheet space-y-5 p-6 sm:p-10" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="name" className="block font-semibold">Name</label>
              <input id="name" name="name" type="text" autoComplete="name" required className="field-light mt-1" placeholder="Your name" />
            </div>
            <div>
              <label htmlFor="email" className="block font-semibold">Email</label>
              <input id="email" name="email" type="email" autoComplete="email" required className="field-light mt-1" placeholder="you@company.com" />
            </div>
            <div>
              <label htmlFor="message" className="block font-semibold">Message</label>
              <textarea id="message" name="message" rows={5} required className="field-light mt-1" placeholder="Tell us about your project" />
            </div>
            <button type="submit" className="btn-primary" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending...' : 'Send message'}
            </button>
            {status === 'sent' && <p role="status" className="font-semibold">Thanks, we have your message and will reply by email.</p>}
            {status === 'error' && (
              <p role="alert" className="font-semibold text-[#b3261e]">
                Your message was not sent. Please try again, or email info@websrc.uk.
              </p>
            )}
          </form>
        </div>
      </section>
    </Layout>
  );
}
