import Link from "next/link";
import { notFound } from "next/navigation";
import BackLink from "@/components/BackLink";
import Button from "@/components/Button";
import Icon from "@/components/Icon";
import { site, schemaAreas } from "@/lib/content";
import { localPages, localUpdated, localAuthor } from "@/lib/local";

/** One Chennai service page per entry in lib/local.ts. Static: every page is built at export time. */
export const dynamicParams = false;

export function generateStaticParams() {
  return localPages.map((p) => ({ service: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ service: string }> }) {
  const { service } = await params;
  const p = localPages.find((x) => x.slug === service);
  if (!p) return {};
  return {
    title: { absolute: p.title },
    description: p.description,
    alternates: { canonical: `/chennai/${p.slug}/` },
    openGraph: { title: p.title, description: p.description, url: `/chennai/${p.slug}/`, images: ["/og.png"] },
  };
}

const BASE = "https://jothiswaroop.com";

export default async function ChennaiServicePage({ params }: { params: Promise<{ service: string }> }) {
  const { service } = await params;
  const p = localPages.find((x) => x.slug === service);
  if (!p) notFound();
  const url = `${BASE}/chennai/${p.slug}/`;

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `${p.serviceType} in Chennai`,
      serviceType: p.serviceType,
      url,
      description: p.answer,
      areaServed: schemaAreas,
      provider: {
        "@type": "ProfessionalService",
        name: "Jothi Swaroop — Performance marketing & AI systems",
        url: `${BASE}/services/`,
        telephone: site.phone,
        address: { "@type": "PostalAddress", addressLocality: "Chennai", addressRegion: "Tamil Nadu", addressCountry: "IN" },
        areaServed: schemaAreas,
        hasMap: site.google.profile,
        sameAs: [site.google.profile],
        founder: { "@type": "Person", name: site.name, url: `${BASE}/about/` },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: p.title,
      url,
      dateModified: localUpdated,
      inLanguage: "en-IN",
      author: { "@type": "Person", name: localAuthor.name, url: `${BASE}/about/` },
      about: { "@type": "Service", name: `${p.serviceType} in Chennai` },
      ...(p.sources ? { citation: p.sources.map((x) => ({ "@type": "CreativeWork", name: x.t, url: x.h, publisher: x.publisher })) } : {}),
    },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: p.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${BASE}/` },
        { "@type": "ListItem", position: 2, name: "Chennai", item: `${BASE}/chennai/` },
        { "@type": "ListItem", position: 3, name: p.name, item: url },
      ],
    },
  ];

  const go = (h: string, children: React.ReactNode, cls: string) =>
    h.startsWith("/creative-lab/") ? <a href={h} className={cls}>{children}</a> : <Link href={h} className={cls}>{children}</Link>;

  return (
    <section className="min-h-[100svh] pt-[96px]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24">
        <BackLink className="mb-8" fallback="/chennai/" />
        <p className="label mt-6"><Link href="/chennai/" className="underline">Chennai</Link> · {p.name}</p>
        <h1 className="mt-4 max-w-4xl text-[clamp(2.25rem,5.5vw,5rem)] leading-[1.03]">{p.h1}</h1>
        <p className="mt-6 max-w-3xl text-xl leading-relaxed text-ink">{p.answer}</p>
        <p className="mt-4 text-sm text-ink">
          By <Link href="/about/" className="underline">{localAuthor.name}</Link> · Updated <time dateTime={localUpdated}>{new Date(localUpdated + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</time>
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button href={`/audit/?s=chennai-${p.slug}`}>Free 10-minute audit</Button>
          <Button href={`https://wa.me/${site.whatsapp}`} variant="ghost">WhatsApp</Button>
        </div>

        <ul className={`mt-14 grid gap-px border hairline bg-line ${p.proof.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-4"}`} aria-label="Results">
          {p.proof.map((x) => (
            <li key={x.label} className="bg-stock p-6">
              <p className="display tnum text-[clamp(2rem,3.5vw,3rem)] leading-none">{x.value}</p>
              <p className="mt-3 text-[0.9375rem] leading-snug text-ink">
                {x.href ? go(x.href, <>{x.label} <Icon name="arrow" size={13} className="ml-0.5 inline-block align-[-0.1em]" /></>, "underline decoration-1 underline-offset-4") : x.label}
              </p>
            </li>
          ))}
        </ul>

        <figure className="mt-14 max-w-3xl border-l-2 border-signal pl-6">
          <blockquote className="display text-[clamp(1.35rem,2.2vw,1.85rem)] leading-snug">&ldquo;{p.quote.text}&rdquo;</blockquote>
          <figcaption className="mt-3 text-[0.9375rem] text-ink">{p.quote.name}, {p.quote.role}</figcaption>
        </figure>

        <div className="mt-16 divide-y hairline border-t hairline">
          {p.sections.map((s) => (
            <article key={s.h} className="grid gap-6 py-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              <h2 className="text-[clamp(1.6rem,2.6vw,2.25rem)] leading-tight">{s.h}</h2>
              <div className="max-w-2xl">
                {s.p.map((t) => <p key={t.slice(0, 32)} className="mb-5 leading-relaxed text-ink">{t}</p>)}
              </div>
            </article>
          ))}
          <article className="grid gap-6 py-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <h2 className="text-[clamp(1.6rem,2.6vw,2.25rem)] leading-tight">Areas served</h2>
            <div className="max-w-2xl">
              <p className="leading-relaxed text-ink">Based in Chennai, serving {site.areas.slice(0, -1).join(", ")} and {site.areas[site.areas.length - 1]}, and businesses across the rest of the city.</p>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink">
                <a href={site.google.profile} className="underline" target="_blank" rel="noreferrer">Jothi Swaroop on Google</a> · <Link href="/pricing/" className="underline">Rates</Link> · <Link href="/about/" className="underline">About</Link>
              </p>
            </div>
          </article>
        </div>

        <div className="mt-6 border-t hairline pt-12">
          <h2 className="text-[clamp(1.6rem,2.6vw,2.25rem)] leading-tight">Questions</h2>
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            {p.faqs.map((f) => (
              <div key={f.q} className="border-l-2 border-signal pl-5">
                <h3 className="font-semibold text-ink">{f.q}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink">{f.a}</p>
              </div>
            ))}
          </div>
        </div>

        {p.sources && (
          <div className="mt-16 border-t hairline pt-10">
            <h2 className="text-[clamp(1.35rem,2vw,1.75rem)] leading-tight">Sources</h2>
            <ul className="mt-4 space-y-2 text-[0.9375rem] text-ink">
              {p.sources.map((x) => <li key={x.h}><a href={x.h} className="underline" target="_blank" rel="noreferrer">{x.t}</a>, {x.publisher}</li>)}
            </ul>
          </div>
        )}

        <div className="mt-16 border-t hairline pt-10">
          <h2 className="text-[clamp(1.35rem,2vw,1.75rem)] leading-tight">About the author</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-ink">
            <Link href="/about/" className="font-semibold underline">{localAuthor.name}</Link> is a performance marketer and AI-systems builder based in Chennai. {localAuthor.credentials}. Every ad figure on this page comes from a case study on this site, with the Ads Manager screenshot it was counted from.
          </p>
        </div>

        <nav aria-label="Related" className="mt-16 flex flex-wrap gap-x-6 gap-y-3 border-t hairline pt-10">
          {p.links.map((l) => go(l.h, <>{l.t} <Icon name="arrow" size={14} className="ml-1 inline-block align-[-0.1em]" /></>, "text-[0.9375rem] font-semibold text-ink underline"))}
        </nav>

        <div className="bezel mt-16">
          <div className="bezel-core flex flex-col gap-5 p-7 md:flex-row md:items-center md:justify-between md:p-9">
            <div>
              <h2 className="opener">Start here</h2>
              <p className="mt-3 max-w-xl text-lg text-ink">The free 10-minute audit shows where the spend is leaking, and whether ads, follow-up or the website is the bottleneck.</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Button href={`/audit/?s=chennai-${p.slug}`}>Free audit</Button>
              <Button href={`/apply/?s=chennai-${p.slug}`} variant="ghost">Apply to work together</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
