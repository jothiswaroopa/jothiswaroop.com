import type { Metadata, Viewport } from "next";
import { Besley, Libre_Franklin } from "next/font/google";
import "./globals.css";
import SmoothScrollLoader from "@/components/motion/SmoothScrollLoader";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import NavTracker from "@/components/NavTracker";
import SectionLabels from "@/components/SectionLabels";
import { site, hero, schemaAreas } from "@/lib/content";
import ChromeGate from "@/components/ChromeGate";
import MotionProvider from "@/components/motion/MotionProvider";

// Share-card description mirrors the live headline — never a second copy that can drift.
const ogLine = hero.headline.map((l) => l.replace(/[*_]/g, "").replace(/\u00a0/g, " ")).join(" ") + " Performance marketing and AI automation for founder-led manufacturers and brands — India, UK, US. Every number screenshot-backed.";

// The Rate Card's two faces: a Clarendon for headlines and prices, a Franklin Gothic for everything else.
// The headline is the largest paint now, so the display face is the one that preloads.
const display = Besley({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-display", display: "swap" });
const sans = Libre_Franklin({ subsets: ["latin"], variable: "--font-sans", display: "swap", preload: false }); // discovered via CSS

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://jothiswaroop.com"),
  // Search title (26 Nov 2026): name first for name searches, then the words buyers type — "digital marketing" appeared
  // nowhere on the homepage, and Maps/Search match on it ("digital marketing near me", "… in Chennai").
  title: "Jothi Swaroop — Digital & Performance Marketing, AI Automation | Chennai",
  description: "Digital and performance marketer and AI automation engineer in Chennai. Meta and Google ads that bring leads and sales, AI video ads, and WhatsApp AI receptionists for founder-led businesses in India, the UK, the US, Canada and Australia.",
  keywords: ["Jothi Swaroop", "Jothi Swaroopa", "performance marketer Chennai", "Meta ads Tirupur manufacturers", "AI automation engineer India", "n8n automation", "Gen AI architect", "lead generation for manufacturers UK", "digital marketing consultant Chennai"],
  authors: [{ name: "Jothi Swaroop", url: "https://jothiswaroop.com" }],
  creator: "Jothi Swaroop",
  alternates: { canonical: "./" }, // resolves per route against metadataBase — never point every page at the home
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: {
    title: "Jothi Swaroop — Performance marketing & AI systems",
    description: ogLine,
    type: "website",
    siteName: "Jothi Swaroop",
    url: "/",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Jothi Swaroop — Performance marketing & AI systems" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f3f4ee",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${sans.variable}`}>
      <head>
        {/* Stable, query-free icon URLs for Google's favicon crawler — the app/icon.* files above get a cache-busting query on every build */}
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
        <link rel="icon" href="/favicon-96.png" type="image/png" sizes="96x96" />
      </head>
      <body>
       <MotionProvider>
        <SmoothScrollLoader />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-signal focus:px-4 focus:py-2 focus:text-stock">
          Skip to content
        </a>
        <NavTracker />
        <ChromeGate><SectionLabels /><Nav /></ChromeGate>
        <main id="main">{children}</main>
        <ChromeGate><Footer /></ChromeGate>
       </MotionProvider>
        {/* Microsoft Clarity — session recordings and heatmaps, so the page can be judged by what
            visitors actually do rather than by taste. afterInteractive (next/script's default) keeps
            it off the critical path: the LCP image and fonts load first, which is why the sans and
            mono faces above are deliberately not preloaded. The project id is not a secret — it ships
            in client JS and is visible to every visitor. An id prop is required on inline scripts. */}
        {/* Clarity, as a plain self-deferring script rather than next/script.

            It was mounted with strategy="afterInteractive" and NEVER RAN in production. The project
            id shipped in the HTML, React hydrated, eleven chunks loaded — and twelve seconds later
            there was still no clarity.ms script in the DOM and no window.clarity. Months of a site
            with analytics installed and no data behind it.

            The cause is scripts/defer-hydration.mjs: it strips Next's own <script async> chunk tags
            and re-injects them from its own loader after the hero paints. That is deliberate and it
            bought mobile LCP 3.6s → 2.3s, but afterInteractive scripts are scheduled by the runtime
            those tags boot, so removing them leaves that queue unflushed.

            A tag this small does not need Next's scheduling. Deferring it to window load keeps it
            off the critical path, so the LCP work is untouched, and makes it independent of
            hydration entirely. The project id is not a secret: it ships in client JS either way.

            Window load turned out to be too early. On a cold load the first paint can trail load
            by a second or more, and Clarity's ~250ms of script landed inside that gap. It now
            waits for the first contentful paint itself, then starts on the first tap, key or
            wheel, or 3s later. Scroll
            is deliberately not a trigger: scroll-snap fires scroll events on its own at first
            render. Every visitor who stays 3s is still recorded. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var d=0,E=["pointerdown","keydown","touchstart","wheel"];function go(){if(d)return;d=1;E.forEach(function(e){removeEventListener(e,go,true)});(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script","yp7ob83rop")}function arm(){E.forEach(function(e){addEventListener(e,go,{capture:true,passive:true})});setTimeout(go,3000)}var P=window.PerformanceObserver;if(!P||!P.supportedEntryTypes||P.supportedEntryTypes.indexOf("paint")<0)return arm();var o=new P(function(l){if(l.getEntriesByName("first-contentful-paint").length){o.disconnect();arm()}});o.observe({type:"paint",buffered:true})})();`,
          }}
        />
        {/* Person schema — ties the domain to the LinkedIn/Instagram profiles for search engines */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: site.name,
            url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://jothiswaroop.com",
            email: site.email || undefined,
            jobTitle: "Performance marketer & AI automation engineer",
            description: "Performance marketer and AI-systems builder in Chennai, working with founder-led businesses in the UK, US and India.",
            address: { "@type": "PostalAddress", addressLocality: "Chennai", addressRegion: "Tamil Nadu", addressCountry: "IN" },
            sameAs: [site.socials.linkedin, site.socials.instagram, "https://instagram.com/jothiswaroop.ai", site.google.profile].filter(Boolean),
            knowsAbout: ["Meta Ads", "AI video ads", "Lead generation", "WhatsApp automation", "AI agents", "n8n", "Generative engine optimisation", "Performance marketing"],
            award: ["Prompt Engineering Champion 2025", "Tamil Nadu Digital Summit award 2026", "Official Digital Partner, VROOM 2026"],
            performerIn: { "@type": "EducationEvent", name: "The Importance of Digital Marketing & AI Automation", description: "Seminar for 60+ entrepreneurs at a business networking meeting", location: { "@type": "Place", name: "Salem, Tamil Nadu, India" }, startDate: "2025-07" },
            areaServed: schemaAreas,
            worksFor: { "@type": "ProfessionalService", name: "Jothi Swaroop — Performance marketing & AI systems", url: `${process.env.NEXT_PUBLIC_SITE_URL ?? "https://jothiswaroop.com"}/services/`, telephone: site.phone, address: { "@type": "PostalAddress", addressLocality: "Chennai", addressRegion: "Tamil Nadu", addressCountry: "IN" }, areaServed: schemaAreas, hasMap: site.google.profile, sameAs: [site.google.profile] },
          }) }}
        />
        {/* Cloudflare Web Analytics — cookieless, no consent banner needed; loads after everything else.
            Skipped on localhost so dev sessions don't count as visits. */}
        {process.env.NODE_ENV === "production" && (
          <script
            defer
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon='{"token": "190178a9bb5a4ba6bdaea040a85daafa"}'
          />
        )}
      </body>
    </html>
  );
}
