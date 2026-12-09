import Link from "next/link";
import BackLink from "@/components/BackLink";
import Button from "@/components/Button";
import Icon from "@/components/Icon";
import { site, schemaAreas } from "@/lib/content";
import { localPages } from "@/lib/local";

export const metadata = {
  title: { absolute: "Digital Marketing, Lead Generation & AI Automation in Chennai | Jothi Swaroop" },
  description: "Marketing and AI services in Chennai for West Mambalam, T. Nagar and the rest of the city: Meta ads for enquiries, AI video ads and AI automation, every result on record.",
  alternates: { canonical: "/chennai/" },
  openGraph: { title: "Digital marketing & AI automation in Chennai — Jothi Swaroop", url: "/chennai/", images: ["/og.png"] },
};

const BASE = "https://jothiswaroop.com";

/** The hub for the Chennai service pages: links each one and states the area once, plainly. */
export default function ChennaiPage() {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: "Jothi Swaroop — Performance marketing & AI systems",
      url: `${BASE}/chennai/`,
      telephone: site.phone,
      address: { "@type": "PostalAddress", addressLocality: "Chennai", addressRegion: "Tamil Nadu", addressCountry: "IN" },
      areaServed: schemaAreas,
      hasMap: site.google.profile,
      sameAs: [site.google.profile],
      founder: { "@type": "Person", name: site.name, url: `${BASE}/about/` },
      hasOfferCatalog: { "@type": "OfferCatalog", name: "Services in Chennai", itemListElement: localPages.map((p) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: `${p.serviceType} in Chennai`, url: `${BASE}/chennai/${p.slug}/` } })) },
    },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: `${BASE}/` }, { "@type": "ListItem", position: 2, name: "Chennai", item: `${BASE}/chennai/` }] },
  ];

  return (
    <section className="min-h-[100svh] pt-[96px]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24">
        <BackLink className="mb-8" />
        <h1 className="mt-6 max-w-4xl text-[clamp(2.25rem,5.5vw,5rem)] leading-[1.03]">Digital marketing and AI automation in Chennai</h1>
        <p className="mt-6 max-w-3xl text-xl leading-relaxed text-ink">
          Jothi Swaroop is a performance marketer based in Chennai, serving West Mambalam, T. Nagar, Ashok Nagar, Kodambakkam and the rest of the city. The work is Meta ads that bring enquiries, AI video ads, and the AI automation that answers every enquiry. Across nine ad accounts it has produced 7,341 lead-form submissions, for clients that include Tharunis Jewellery, Sri Raja Rajeswari Traders and Angel Homemade Cakes in Chennai.
        </p>

        <div className="mt-14 divide-y hairline border-y hairline">
          {localPages.map((p) => (
            <Link key={p.slug} href={`/chennai/${p.slug}/`} className="group grid gap-3 py-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-8">
              <h2 className="text-[clamp(1.6rem,2.6vw,2.25rem)] leading-tight">
                {p.name} in Chennai <Icon name="arrow" size={18} className="ml-1 inline-block align-[-0.05em] transition-transform duration-300 ease-out-expo group-hover:translate-x-1" />
              </h2>
              <p className="max-w-2xl leading-relaxed text-ink">{p.description}</p>
            </Link>
          ))}
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <h2 className="text-[clamp(1.6rem,2.6vw,2.25rem)] leading-tight">Areas served</h2>
          <div className="max-w-2xl">
            <p className="leading-relaxed text-ink">{site.areas.join(" · ")}</p>
            <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink">
              <a href={site.google.profile} className="underline" target="_blank" rel="noreferrer">Jothi Swaroop on Google</a> · <Link href="/work/" className="underline">Case studies</Link> · <Link href="/pricing/" className="underline">Rates</Link>
            </p>
          </div>
        </div>

        <div className="bezel mt-16">
          <div className="bezel-core flex flex-col gap-5 p-7 md:flex-row md:items-center md:justify-between md:p-9">
            <div>
              <h2 className="opener">Start here</h2>
              <p className="mt-3 max-w-xl text-lg text-ink">The free 10-minute audit shows where the spend is leaking, and whether ads, follow-up or the website is the bottleneck.</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Button href="/audit/?s=chennai">Free audit</Button>
              <Button href={`https://wa.me/${site.whatsapp}`} variant="ghost">WhatsApp</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
