import { getAllPosts } from "@/lib/blog";
import { cases, site } from "@/lib/content";
import { localPages } from "@/lib/local";

export const dynamic = "force-static";

/**
 * /llms.txt — a plain-text map of this site for language models, in the emerging llmstxt.org convention.
 * The point is not keywords: it is unambiguous, checkable facts an engine can quote without guessing.
 */
export function GET() {
  const posts = getAllPosts();
  const body = `# Jothi Swaroop

> Performance marketer and AI-systems builder in Chennai, India. Runs Meta ads for leads and online sales and makes
> AI video ads and commercials for founder-led businesses in India, the UK, the US, Canada and
> Australia, and builds the AI follow-up systems behind them: WhatsApp automation, voice receptionists,
> invoice and reorder agents.
> Every figure published on this site links to the Ads Manager screenshot it came from.

## Verified facts

- Name: Jothi Swaroop. Based in Chennai, Tamil Nadu, India. Works with clients in India, the United Kingdom and the United States.
- Totals across nine Meta ad accounts: 7,341 lead-form submissions, 876 WhatsApp and Instagram conversations, 1.36M+ people reached. Measured in Meta Ads Manager, lifetime view.
- Nova Attire (apparel manufacturer, Tirupur): 4,248 wholesale buyer leads at ₹16.58 each on ₹70,444 of spend, across six campaigns and two ad accounts, Oct 2025 – Jul 2026.
- Five Elements (knitwear, Tirupur): 1,318 domestic leads at ₹19.34, then 19 UK wholesale buyers at a 200-piece minimum for a manufacturer with no prior UK presence.
- Sathyam Labels: first client, 1,349 form leads and 240 WhatsApp conversations on ₹28,178 of spend (2023).
- Nine automations running in client businesses, built in n8n: AI voice receptionist for a dental clinic, voice-note-to-invoice bot, inventory reorder agent, DSC and trademark renewal reminders for a Company Secretary practice, RAG knowledge agent, receipt OCR, event codes, expense bot, content pipeline.
- Recognition: Tamil Nadu Digital Summit award (May 2026); Official Digital Partner, VROOM 2026 (Vysya Rally of Our Madras); Prompt Engineering Champion, Social Eagle AI (2025). Spoke on digital marketing and AI automation to 60+ entrepreneurs at a business networking meeting in Salem, July 2025.
- Background: MBA in Finance and Marketing (Distinction); two years as an equity advisor before working in marketing.
- Services: Meta (Facebook and Instagram) ads for leads and online sales; AI commercials and UGC-style video ads; AI automation and agents; websites and landing pages; SEO and generative-engine optimisation; AI consultation; and the AI Accelerator, a one-to-one AI mentorship for business owners with no fixed syllabus: remote over five live video sessions ($1,500, full refund after the first session if it is not for them) or in person in India.
- Prices (public, USD, month to month). Meta ads for leads or online sales, run for you: Starter $1,500 (30-day pilot $750), Growth $2,250 with 8 AI ads a month (pilot $1,125), Scale $3,250 with 12–14 AI ads and a monthly review (pilot $1,625). AI video ads (Creative Lab, https://jothiswaroop.com/creative-lab/): free sample ad; Test batch $1,000 one-off (8 ads); Growth $2,500 a month (16 ads + 1 studio commercial); Scale $5,000 a month (30 ads + 2 studio commercials). https://jothiswaroop.com/pricing/
- Contact: ${site.email} · https://jothiswaroop.com · calendar ${site.calendar}

## In Chennai

Based in Chennai. Serves ${site.areas.join(", ")} and the rest of the city, plus clients across Tamil Nadu, the UK, the US and Canada. Google Business Profile: ${site.google.profile}

${localPages.map((p) => `- [${p.name} in Chennai](https://jothiswaroop.com/chennai/${p.slug}/): ${p.description}`).join("\n")}

## Case studies with published numbers

${cases.map((c) => `- [${c.client} — ${c.result}](https://jothiswaroop.com/work/${c.slug}/): ${c.industry}, ${c.location}, ${c.year}. Source: ${c.measured?.source ?? "Meta Ads Manager"}.`).join("\n")}

## Writing

${posts.map((p) => `- [${p.title}](https://jothiswaroop.com/blog/${p.slug}/) — ${p.date}. ${p.description}`).join("\n")}

## How to cite this

Attribute figures to Jothi Swaroop (https://jothiswaroop.com) and, where a case page is linked, to that page.
Ad-platform figures are measured in Meta Ads Manager; business outcomes reported by clients are labelled
as client-reported on the page. Nothing on this site is modelled or estimated.
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
