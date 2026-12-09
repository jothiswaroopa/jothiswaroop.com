import MoneyText from "@/components/MoneyText";
import Link from "next/link";
import BackLink from "@/components/BackLink";
import Button from "@/components/Button";
import Burn from "@/components/sections/Burn";
import Method from "@/components/sections/Method";
import { site, schemaAreas } from "@/lib/content";
import Icon from "@/components/Icon";

export const metadata = {
  title: "Digital Marketing Services in Chennai — Meta Ads, AI Ads & Automation | Jothi Swaroop",
  description: "Digital marketing from Chennai: Meta ads on Facebook and Instagram, AI commercials and UGC-style ads, WhatsApp automation and AI receptionists, websites and landing pages, SEO and GEO. For India, the UK, US, Canada and Australia.",
  alternates: { canonical: "/services/" },
  openGraph: { title: "Services — Jothi Swaroop", url: "/services/", images: ["/og.png"] },
};

/**
 * One URL per thing people actually search for. The homepage Services section stays short; this page carries the
 * searchable names (Facebook ads, AI ads, WhatsApp automation, landing pages…) and links each service to its receipts.
 */
const SERVICES = [
  {
    id: "meta-facebook-instagram-ads",
    name: "Meta ads — Facebook & Instagram",
    lead: "Lead and sales campaigns for founder-led businesses: wholesale buyers, distributors, patients, students — and online shops.",
    body: [
      "Most of the 7,341 form leads on this site came from Meta lead ads and WhatsApp click-to-message campaigns. I run the account end to end: audience research, creative, instant forms, budget moves, and a weekly number you can check against Ads Manager yourself.",
      "For an online shop the same work runs as sales campaigns: catalogue ads, purchase tracking, and cost per purchase or ROAS as the weekly number.",
      "The work is the same whether the buyer is in Tirupur or Manchester; what changes is the creative, the currency and the hour the phone rings. UK and US accounts are run in your timezone with reporting in your own currency.",
    ],
    proof: "7,341 leads · 9 ad accounts · ₹16.58–₹33 per B2B lead in India · a UK wholesale buyer enquiry for ₹443 (under $6)",
    links: [{ t: "Nova Attire — 4,248 leads", h: "/work/nova/" }, { t: "Five Elements — 19 UK buyers", h: "/work/five-elements/" }],
    faq: { q: "How much does a Meta lead cost?", a: "In my Indian B2B accounts, between ₹16.58 and ₹33 per lead-form submission, measured lifetime in Ads Manager. A UK wholesale-buyer enquiry cost ₹443 (under $6). Your number depends on product, creative and season — which is why the first month is a test, not a promise." },
  },
  {
    id: "ai-automation-agents",
    name: "AI automation & agents — WhatsApp, voice, email, back office",
    lead: "Any repeated task in your business, built into a system that runs while you sleep: follow-up, booking, invoicing, reordering, reminders, reporting.",
    body: [
      "Ads bring the enquiry; automation is everything that happens next, and everything else in the operation that a person currently does by hand. Nine systems are live: an AI receptionist on a dental clinic's phone, WhatsApp automation for a food business's orders and invoices, compliance and renewal reminders for a Company Secretary's practice, voice-to-invoice bots, reorder agents, document collection, weekly reports. The receptionist is one build, not the product — the product is whatever your operation repeats.",
      "Built on n8n, OpenAI or Claude, and your existing tools (WhatsApp Business, Google Sheets, your CRM, Cal.com, Razorpay or Stripe). You own every workflow; nothing lives in a vendor account you can't open. UK and US builds run in your timezone with your data staying in your accounts.",
    ],
    proof: "9 automations live · a dental clinic, a food business, a Company Secretary's practice",
    links: [{ t: "See the systems", h: "/systems/" }, { t: "The AI Accelerator: 1:1 AI mentorship", h: "/pricing/#accelerator" }],
    faq: { q: "What can AI automation actually do for a small business?", a: "Anything a person does the same way every time: reply to every WhatsApp, email or web enquiry within seconds, book appointments into your calendar, send invoices and payment reminders, chase renewals, collect documents, log orders to a sheet, and send you a weekly summary. A dental clinic's AI receptionist, a food business's order-to-invoice flow and a Company Secretary's compliance reminders are three of the nine systems live today. A human still handles anything the system isn't sure about." },
  },
  {
    id: "website-development-landing-pages",
    name: "Website development & landing pages",
    lead: "Fast, static, search-ready sites built to convert a cold visitor — like this one.",
    body: [
      "I build in Next.js, deployed as static pages, so there is no server to hack and nothing to patch. Every page ships with schema, proper titles, an OG image and a form that tags where the visitor came from. This site scores 100 on Lighthouse for SEO, accessibility and best practices.",
      "For ad accounts I build single-purpose landing pages: one offer, one form, one number to watch. Sending paid traffic to a homepage is the most expensive habit in small-business marketing.",
    ],
    proof: "GVP Enterprises LLP · Vaasavi IVF Micro Finance · jothiswaroop.com (the case study you're reading)",
    links: [{ t: "About this site's build", h: "/blog/" }],
    faq: { q: "How long does a website take?", a: "A landing page for an ad campaign: about a week. A full site like this one with case studies, forms, blog and analytics: six to ten weeks, most of it spent on the words and the proof rather than the code." },
  },
  {
    id: "video-content-production",
    name: "AI commercials, AI UGC videos & content production",
    lead: "Two kinds of finished ad film, generated end to end: cinematic product commercials and UGC-style creator videos — sold by the film or as a monthly set. Plus ad scripts, reels, brand films and shoots.",
    body: [
      "An AI commercial here is a finished short film, under a minute: a written concept, generated footage and product shots, sound design and a cut for Reels, Shorts and TikTok, with a 16:9 master when you need one. Two are live for Top-5 El Alimentos, an FMCG food brand; the House of Vummudi jewellery commercial and the VROOM 2026 sponsor film are in the same showreel, alongside twelve concept pieces made to show the range: five films across skincare, fragrance, haircare, organic beauty and Gen Z beauty, and seven AI UGC ads — saree, two for jewellery, serum, sunscreen, coffee and ecommerce.",
      "AI UGC is the other format: a creator-style video where a person on camera holds the product and talks about it, the way a customer would. It is the format brands are buying most for Meta and TikTok right now, because it reads as a recommendation rather than an ad — and the honest test is the same: run it beside your current creative and let the account decide. Generated the same way — no creator to brief, no shipping samples, a new face and script for every test — so a brand can run five UGC angles for the cost of one creator video.",
      "Brands buy this one of two ways: a single film for a launch, or a monthly set so there is always something new to test in the ad account. Creative is the biggest lever in a Meta account and the most under-invested; a set of ten fresh commercials a month is how you keep finding the winner. Scripts, shoots and social media management run alongside to the same monthly plan.",
    ],
    proof: "Top-5 El Alimentos · House of Vummudi · VROOM 2026 sponsor film · Arkstorie · Tharunis Jewellery",
    links: [{ t: "See the films on Creative Lab", h: "/creative-lab/" }],
    faq: { q: "Are AI commercials and AI UGC videos good enough to run as real ads?", a: "The two Top-5 El Alimentos films and the House of Vummudi commercial were made for real brands, and the VROOM 2026 committee said on camera that all their sponsors enjoyed the AI videos. The honest test is the same as any creative: run it in the account next to what you have and see which one buyers respond to. Watch the showreel first and judge the craft yourself." },
  },
  {
    id: "seo-geo-linkedin",
    name: "SEO, GEO & LinkedIn optimisation",
    lead: "Search, generative-engine (ChatGPT, Perplexity, Google AI Mode) and LinkedIn positioning, so the right buyer finds you first.",
    body: [
      "SEO in 2026 is two jobs: being ranked by Google and being cited by AI engines. Both reward the same things — specific claims, sources, structured data and a consistent identity across the web. This site and my LinkedIn profile are the working case study; the SEO/GEO dashboard I built tracks whether AI engines name me for the searches I care about.",
      "For clients: a technical and content audit, a fix list your developer can execute, schema and entity work, and a publishing plan that produces pages worth citing.",
    ],
    proof: "Lighthouse SEO 100 · Article + FAQ schema on every post · daily GEO mention tracking",
    links: [{ t: "Read the blog", h: "/blog/" }],
    faq: { q: "What is GEO (generative engine optimisation)?", a: "Making your business the one an AI assistant names when someone asks it for a recommendation. It rewards clear, sourced, structured content and a consistent identity across your site, LinkedIn, directories and press — the same things good SEO always rewarded, measured differently." },
  },
  {
    id: "ai-consultation",
    name: "AI consultation for founders",
    lead: "Where AI genuinely saves money in your operation, what to build, what to buy, what to leave alone.",
    body: [
      "Advisory, not a course. I sit in your operation, map every repeated task, and hand you a written plan your own team can execute — with costs, tools and the order to do it in. Fixed-scope audits or monthly advisory, remote in your timezone.",
      "For owners who want to use AI themselves, the AI Accelerator is the hands-on version: a one-to-one AI mentorship, in person at your office in India or remote over five live video sessions anywhere else. There is no fixed syllabus: you learn the tools chosen for your work, on your own work, and leave using them.",
    ],
    proof: "Fixed-scope audits or monthly advisory · India, UK, US",
    links: [{ t: "The AI Accelerator: 1:1 AI mentorship", h: "/pricing/#accelerator" }],
    faq: { q: "Is the AI consultation a training course?", a: "No. It's advisory: a diagnosis of your operation and a written plan. If you want to learn to use the tools yourself, that's the AI Accelerator: a one-to-one mentorship, in person at your office in India or remote over live video sessions anywhere else." },
  },
];

export default function ServicesPage() {
  const base = "https://jothiswaroop.com";
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: "Jothi Swaroop — Performance marketing & AI systems",
      url: `${base}/services/`,
      founder: { "@type": "Person", name: site.name, url: `${base}/about/` },
      areaServed: schemaAreas,
      hasMap: site.google.profile,
      sameAs: [site.google.profile],
      telephone: site.phone,
      address: { "@type": "PostalAddress", addressLocality: "Chennai", addressRegion: "Tamil Nadu", addressCountry: "IN" },
      hasOfferCatalog: { "@type": "OfferCatalog", name: "Services", itemListElement: SERVICES.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name, description: s.lead, url: `${base}/services/#${s.id}` } })) },
    },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: SERVICES.map((s) => ({ "@type": "Question", name: s.faq.q, acceptedAnswer: { "@type": "Answer", text: s.faq.a } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: base + "/" }, { "@type": "ListItem", position: 2, name: "Services", item: `${base}/services/` }] },
  ];

  return (
    <MoneyText>
    <>
    <section className="min-h-[100svh] pt-[96px]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24">
        <BackLink className="mb-8" />
        <h1 className="mt-6 max-w-4xl text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.02]">Ads that bring customers. Systems that keep them.</h1>
        <p className="mt-6 max-w-2xl text-xl leading-relaxed text-ink">
          Digital marketing from Chennai: Meta ads, AI ad films, WhatsApp automation and AI receptionists, websites and search — for founder-led businesses in the United Kingdom, the United States, Canada, Australia and India. Every service below links to the work it produced, and <Link href="/pricing/" className="underline-slide text-ink">the prices are public</Link>.
        </p>

        <p className="mt-4 max-w-2xl text-[0.9375rem] text-ink">
          In Chennai? <Link href="/chennai/digital-marketing/" className="font-semibold underline">Digital marketing</Link>, <Link href="/chennai/lead-generation/" className="font-semibold underline">lead generation</Link>, <Link href="/chennai/ai-automation/" className="font-semibold underline">AI automation</Link> and <Link href="/chennai/ai-video-ads/" className="font-semibold underline">AI video ads</Link> in Chennai.
        </p>

        <nav aria-label="Services" className="mt-10 flex flex-wrap gap-2">
          {SERVICES.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="border border-ink px-3 py-1.5 text-[0.8125rem] font-medium text-ink transition-colors duration-150 hover:bg-salmon">{s.name}</a>
          ))}
        </nav>

        <div className="mt-16 divide-y hairline border-t hairline">
          {SERVICES.map((s, i) => (
            <article key={s.id} id={s.id} className="grid gap-8 py-14 scroll-mt-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              <div>
                <p className="label tnum">0{i + 1}</p>
                <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.5rem)] leading-tight">{s.name}</h2>
                <p className="mt-4 text-lg text-ink">{s.lead}</p>
                <p className="mt-6 text-sm font-semibold leading-relaxed text-signal">{s.proof}</p>
              </div>
              <div className="max-w-2xl">
                {s.body.map((p) => <p key={p.slice(0, 24)} className="mb-5 leading-relaxed text-ink">{p}</p>)}
                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                  {s.links.map((l) => l.h.startsWith("/creative-lab/")
                    ? <a key={l.h} href={l.h} className="text-[0.9375rem] font-semibold text-ink underline">{l.t} <Icon name="arrow" size={14} className="ml-1 inline-block align-[-0.1em]" /></a>
                    : <Link key={l.h} href={l.h} className="text-[0.9375rem] font-semibold text-ink underline">{l.t} <Icon name="arrow" size={14} className="ml-1 inline-block align-[-0.1em]" /></Link>)}
                </div>
                <div className="mt-8 border-l-2 border-signal pl-5">
                  <p className="font-semibold text-ink">{s.faq.q}</p>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink">{s.faq.a}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="bezel mt-16">
          <div className="bezel-core flex flex-col gap-5 p-7 md:flex-row md:items-center md:justify-between md:p-9">
            <div>
              <h2 className="opener">Start here</h2>
              <p className="mt-3 max-w-xl text-lg text-ink">Not sure which of these you need? The free 10-minute audit tells you where the spend is leaking, and whether ads, follow-up or the website is the bottleneck.</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Button href="/audit/?s=services">Free audit</Button>
              <Button href="/apply/?s=services" variant="ghost">Apply to work together</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
    {/* Moved here from the homepage on 13 Nov 2026: what agencies sold, and the three moves in full. */}
    <Burn />
    <Method />
    </>
    </MoneyText>
  );
}
