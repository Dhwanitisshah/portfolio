import { Analytics } from "@vercel/analytics/next";
import type { AppProps } from "next/app";
import Head from "next/head";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ScrollToTop from "@/components/ScrollToTop";
import { SITE, SOCIAL_LINKS } from "@/lib/constants";
import { fontVariables } from "@/lib/fonts";
import "@/styles/globals.css";

const PERSON_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  url: SITE.url,
  jobTitle: "Full-Stack Engineer",
  alumniOf: "Bharati Vidyapeeth (DU) College of Engineering, Pune",
  sameAs: SOCIAL_LINKS.filter((link) => link.href.startsWith("http")).map(
    (link) => link.href,
  ),
};

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      {/* Site-wide metadata. This lives here rather than in `_document.tsx`
          because Next warns against putting <title> there, and splitting the
          tags across two files invites them drifting apart. Individual pages
          can still override any of it with their own next/head. */}
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{SITE.title}</title>
        <meta name="description" content={SITE.description} />
        <link rel="canonical" href={SITE.url} />

        <meta property="og:title" content={SITE.title} />
        <meta property="og:description" content={SITE.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={SITE.url} />
        <meta property="og:site_name" content={SITE.name} />
        <meta property="og:locale" content={SITE.locale} />

        <meta property="og:image" content={`${SITE.url}/og.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={SITE.title} />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={SITE.title} />
        <meta name="twitter:description" content={SITE.description} />
        <meta name="twitter:image" content={`${SITE.url}/og.png`} />

        {/* Lets search engines tie the site to the same person as the
            LinkedIn and GitHub profiles. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_SCHEMA) }}
        />
      </Head>

      {/* Font variables land here so every Tailwind `font-*` utility below
          resolves; the flex column keeps the footer at the bottom. */}
      <div
        className={`${fontVariables} flex min-h-screen flex-col bg-background font-sans text-ink`}
      >
        <Header />
        <main className="flex-1">
          <Component {...pageProps} />
        </main>
        <Footer />
        <ScrollToTop />
        {/* Page views, no cookies. Only records on the Vercel deployment once
            Web Analytics is switched on for the project. */}
        <Analytics />
      </div>
    </>
  );
}
