/**
 * Chennai service pages (9 Dec 2026): one page per service people in Chennai actually search for, so the site can
 * rank for "digital marketing T. Nagar", "lead generation Chennai" and the rest, not only for Jothi's name.
 *
 * Rules for this file:
 * - Every figure here already appears on the site (lib/content.ts cases, automations, testimonials) or in the
 *   approved facts. Nothing is estimated, and no client is named who isn't already named on the site.
 * - No prices: rupee prices are kept out of search on purpose (see app/india/page.tsx). Pages link to /pricing/,
 *   which shows rupees to visitors in India.
 * - Each page opens with a plain answer of who, what and where, so search engines and AI assistants can quote it.
 */

export type LocalPage = {
  slug: string;
  name: string; // short name, used in the hub and breadcrumbs
  serviceType: string;
  title: string;
  description: string;
  h1: string;
  answer: string;
  proof: { value: string; label: string; href?: string }[];
  sections: { h: string; p: string[] }[];
  faqs: { q: string; a: string }[];
  links: { t: string; h: string }[];
  // A client's own words, verbatim from lib/content.ts videoTestimonials (each has a video on the site).
  quote: { text: string; name: string; role: string };
  // Outside sources for any claim that isn't Jothi's own data.
  sources?: { t: string; h: string; publisher: string }[];
};

/** When these pages last changed in substance. Shown on the page and used as dateModified. */
export const localUpdated = "2026-12-20";

/** Who wrote the pages and why they're worth trusting: facts already published in llms.txt. */
export const localAuthor = {
  name: "Jothi Swaroop",
  credentials: "MBA in Finance and Marketing (Distinction) · Tamil Nadu Digital Summit award 2026 · Prompt Engineering Champion 2025 · Official Digital Partner, VROOM 2026",
};

export const localPages: LocalPage[] = [
  {
    slug: "digital-marketing",
    name: "Digital marketing",
    serviceType: "Digital marketing",
    title: "Digital Marketing Agency in Chennai: T. Nagar & West Mambalam | Jothi Swaroop",
    description: "Digital marketing in Chennai for West Mambalam, T. Nagar and the city: Meta ads for enquiries, AI video ads and WhatsApp follow-up, every result on record.",
    h1: "Digital marketing in Chennai, from West Mambalam to T. Nagar",
    answer:
      "Jothi Swaroop is a performance marketer in Chennai. He runs Meta ads on Facebook and Instagram for enquiries and sales, makes AI video ads, and builds the WhatsApp follow-up behind them, for businesses in West Mambalam, T. Nagar, Ashok Nagar, Kodambakkam and across Chennai. Across nine ad accounts the work has produced 7,341 lead-form submissions, and every figure on this site links to the Ads Manager screenshot it was counted from.",
    proof: [
      { value: "7,341", label: "lead-form submissions across 9 ad accounts", href: "/work/" },
      { value: "321", label: "WhatsApp and Instagram conversations for Tharunis Jewellery, Chennai", href: "/work/tharunis/" },
      { value: "323", label: "retailer and distributor leads for Sri Raja Rajeswari Traders, Chennai", href: "/work/srr/" },
      { value: "84", label: "order leads for Angel Homemade Cakes, Chennai, at ₹200 a day", href: "/work/angel/" },
    ],
    sections: [
      {
        h: "What the work is",
        p: [
          "Three things, run together. Meta ads that bring enquiries, through lead forms or WhatsApp click-to-message. AI video ads, so there is always new creative to test. And the follow-up that answers every enquiry within seconds, so the money spent on the ad isn't lost at the reply.",
          "Around those: landing pages built for one offer, and search work so the business is found on Google and named by AI assistants. One person runs all of it, so nothing is lost between an ads team, a design team and a developer.",
        ],
      },
      {
        h: "Work for Chennai businesses",
        p: [
          "Tharunis Jewellery has four showrooms in Chennai. Five messaging campaigns started 321 WhatsApp and Instagram conversations, and a jhumka video drove 5,687 link clicks at ₹0.39 each, reaching 156K people on ₹2,214.",
          "Sri Raja Rajeswari Traders, a pooja-products manufacturer and distributor, had never had a trackable enquiry from ads. The first campaigns brought 323 retailer and distributor leads at ₹37.15 on ₹12,000, plus a WhatsApp campaign at ₹13.71 per conversation.",
          "Angel Homemade Cakes, a home bakery, got 84 order leads from three small campaigns at ₹200 a day, ₹5,508 in all. For VROOM 2026, the Vysya Rally of Our Madras, Be The Brand was Official Digital Partner: posters, email automation and AI videos. The organising committee said on camera that all their sponsors enjoyed the AI videos.",
        ],
      },
      {
        h: "For showrooms and shops in T. Nagar",
        p: [
          "T. Nagar runs on walk-in retail: jewellery, silk and textile showrooms around Ranganathan Street and Pondy Bazaar. For a showroom the ad's job is usually a WhatsApp conversation or a visit, not a form, so the campaign is a click-to-WhatsApp ad shown to people within a few kilometres of the store, with the collection on video.",
          "Every message can get an instant WhatsApp reply with the catalogue and the store timings, so a buyer who writes at night is still answered before the shop opens. The closest result on record is a Chennai jewellery brand with four showrooms: 321 WhatsApp and Instagram conversations from five messaging campaigns.",
        ],
      },
      {
        h: "How it starts",
        p: [
          "With the free 10-minute audit: it shows where the ad spend is leaking, and whether the ads, the follow-up or the website is the bottleneck. If ads are the answer, the first month runs as a test with one weekly number you can check in Ads Manager yourself.",
        ],
      },
    ],
    faqs: [
      { q: "How much does digital marketing cost in Chennai?", a: "Rates are on the pricing page, shown in rupees to visitors in India. What the spend buys matters more than the fee: in my Indian B2B accounts a Meta lead has cost between ₹16.58 and ₹33, measured lifetime in Ads Manager." },
      { q: "Can a small Chennai business start with a small budget?", a: "Yes. Angel Homemade Cakes, a home bakery in Chennai, got 84 order leads from three campaigns running at ₹200 a day, ₹5,508 in total." },
      { q: "Which areas of Chennai do you serve?", a: "West Mambalam, T. Nagar, Ashok Nagar, Kodambakkam, K. K. Nagar, Vadapalani, Saidapet, Nungambakkam, Guindy, Mylapore, Virugambakkam, Valasaravakkam and the rest of Chennai, as well as clients across Tamil Nadu, the UK and the US." },
      { q: "How do I know the results are real?", a: "Every figure on this site links to the Meta Ads Manager screenshot it was counted from. Leads are counted as Meta lead-form submissions, and each one is recorded in Meta's own lead centre against the ad and form that produced it." },
      { q: "Do you work with shops and showrooms in T. Nagar?", a: "Yes. T. Nagar is one of the areas served, along with West Mambalam, Ashok Nagar and Kodambakkam. For a showroom the usual setup is a click-to-WhatsApp ad shown near the store, an instant reply with the catalogue, and one weekly number you can check in Ads Manager." },
      { q: "Is this an agency or one person?", a: "One person. Be The Brand is the studio name I worked under for the Chennai projects, the name you'll hear in the client videos. Same person, same receipts." },
    ],
    links: [
      { t: "Lead generation in Chennai", h: "/chennai/lead-generation/" },
      { t: "AI automation in Chennai", h: "/chennai/ai-automation/" },
      { t: "AI video ads in Chennai", h: "/chennai/ai-video-ads/" },
      { t: "All case studies", h: "/work/" },
    ],
    quote: { text: "Amazing, holistic deliverables — right from the registration to the promo videos to the social media throughout the entire programme.", name: "Kala Praveen", role: "Architect, Cynosure Architects, Chennai" },
  },
  {
    slug: "lead-generation",
    name: "Lead generation",
    serviceType: "Lead generation",
    title: "Lead Generation Company in Chennai: Meta Ads for Enquiries | Jothi Swaroop",
    description: "Lead generation in Chennai with Meta lead ads and WhatsApp campaigns: 7,341 lead-form submissions across nine ad accounts, every one counted from Ads Manager.",
    h1: "Lead generation in Chennai: enquiries from Meta ads, every one on record",
    answer:
      "For lead generation in Chennai, Jothi Swaroop runs Meta lead ads and WhatsApp click-to-message campaigns on Facebook and Instagram, then sets up the follow-up so every enquiry gets an answer. Across nine ad accounts that has produced 7,341 lead-form submissions and 876 conversations, including 4,248 wholesale buyer leads for one Tirupur manufacturer at ₹16.58 each.",
    proof: [
      { value: "7,341", label: "lead-form submissions across 9 ad accounts", href: "/work/" },
      { value: "876", label: "conversations started from ads" },
      { value: "4,248", label: "wholesale buyer leads for Nova Attire at ₹16.58 each", href: "/work/nova/" },
      { value: "323", label: "leads at ₹37.15 for Sri Raja Rajeswari Traders, Chennai", href: "/work/srr/" },
    ],
    sections: [
      {
        h: "How the leads come in",
        p: [
          "Two routes. A Meta lead form, where the buyer fills in their details without leaving Facebook or Instagram, or a click-to-WhatsApp ad that opens a chat with your business. Which one fits depends on how your buyers like to talk: a distributor fills in a form, a jewellery buyer wants to message.",
          "I run the account end to end: audience research, the creative, the form questions, budget moves, and one weekly number you can check in Ads Manager yourself.",
        ],
      },
      {
        h: "What happens after the lead",
        p: [
          "A lead that waits for a reply can go cold. So the follow-up is part of the job: an instant WhatsApp reply, every lead logged to a sheet, and a reminder for anyone who said 'later'.",
          "The second order matters as much as the first. At Nova Attire the campaigns brought 4,248 buyer leads, but nothing captured the second order: no reorder timing and no follow-up when a buyer's stock would run low.",
        ],
      },
      {
        h: "Results by type of business",
        p: [
          "Manufacturers selling to the trade: 4,248 wholesale buyer leads for Nova Attire, 1,349 form leads and 240 WhatsApp conversations for Sathyam Labels, and 323 retailer leads for Sri Raja Rajeswari Traders in Chennai. Retail: 321 conversations for Tharunis Jewellery's four Chennai showrooms. Food: 84 order leads for a Chennai home bakery at ₹200 a day.",
        ],
      },
    ],
    faqs: [
      { q: "How much does a lead cost in Chennai?", a: "In my Indian B2B accounts, between ₹16.58 and ₹33 per lead-form submission, measured lifetime in Ads Manager. A Chennai pooja-products distributor paid ₹37.15 a lead, and a home bakery ₹47 to ₹77. Your number depends on the product, the creative and the season." },
      { q: "How fast do the leads start?", a: "Nova Attire said, in Tamil: within ten days, 150-plus enquiries came in, and we are converting many of them. How fast yours start depends on the product, the creative and the season." },
      { q: "Are the leads genuine?", a: "Nova Attire tracked every lead live in a Google Sheet and reported that only about 5–6% were junk; the rest were relevant to their niche. Every lead is a Meta lead-form submission recorded in Meta's own lead centre." },
      { q: "Do you guarantee a number of leads?", a: "No. The first month is a test, not a promise, with one weekly number you can check in Ads Manager yourself." },
      { q: "Do you only work with Chennai businesses?", a: "No. Clients include manufacturers in Tirupur, a showroom in Tindivanam, and campaigns for buyers in the UK, the US and Canada. Chennai is home base." },
    ],
    links: [
      { t: "Nova Attire: 4,248 leads, every screenshot", h: "/work/nova/" },
      { t: "Digital marketing in Chennai", h: "/chennai/digital-marketing/" },
      { t: "AI automation for the follow-up", h: "/chennai/ai-automation/" },
      { t: "Free 10-minute audit", h: "/audit/" },
    ],
    quote: { text: "I had meetings with other agencies also. I never got to this stage, but Swaroop did. The response is very good — I never expected such a response.", name: "Sriram", role: "Executive Director, Sathyam Labels, Tirupur" },
  },
  {
    slug: "ai-automation",
    name: "AI automation",
    serviceType: "AI automation",
    title: "AI Automation Agency in Chennai: WhatsApp, Voice & Back Office | Jothi Swaroop",
    description: "AI automation for Chennai businesses: instant WhatsApp replies, AI voice receptionists, invoice and reorder agents and renewal reminders. Nine systems live.",
    h1: "AI automation in Chennai: replies, bookings and paperwork, handled by systems",
    answer:
      "Jothi Swaroop builds AI automation for businesses in Chennai: WhatsApp replies within seconds, AI voice receptionists that book appointments, invoice and reorder agents, and renewal reminders. Nine systems are live in client businesses today, built in n8n with OpenAI or Claude on the tools the business already uses, and the business owns every workflow.",
    proof: [
      { value: "9", label: "automations live in client businesses", href: "/systems/" },
      { value: "Voice AI", label: "receptionist that answers a dental clinic's phone and books into its calendar", href: "/systems/" },
      { value: "10 / 90", label: "days' notice before a DSC or trademark expires, for a Company Secretary in Chennai", href: "/systems/" },
    ],
    sections: [
      {
        h: "What can be automated",
        p: [
          "Anything a person does the same way every time: replying to every WhatsApp, email or web enquiry, booking appointments into a calendar, sending invoices and payment reminders, chasing renewals, collecting documents, logging orders to a sheet, and sending the owner a weekly summary.",
        ],
      },
      {
        h: "Three systems running now",
        p: [
          "An AI receptionist for a dental clinic: a voice agent answers the phone, works out what the caller wants, and books, moves or cancels the appointment in the clinic's calendar, or hands off to the front desk by SMS.",
          "Expiry reminders for a practising Company Secretary in Chennai: every client's dates sit in one sheet, and the workflow emails a reminder 10 days before a digital signature certificate expires and 90 days before a trademark does. Nobody has to remember.",
          "A voice-order to invoice bot: send a voice note or text on Telegram, and it transcribes the order, matches the menu, logs the sale and sends back a finished invoice PDF.",
        ],
      },
      {
        h: "How it's built",
        p: [
          "On n8n, OpenAI or Claude, and the tools you already use: WhatsApp Business, Google Sheets, your CRM, Cal.com, Razorpay or Stripe. You own every workflow; nothing lives in a vendor account you can't open. A person still handles anything the system isn't sure about.",
          "If you'd rather learn to use AI yourself, the AI Accelerator is a one-to-one mentorship, in person at your office. D Balaji, who designs centralised AC systems, took it in Chennai: \"Frankly speaking, I am not that tech savvy. I was not sure where to start.\"",
        ],
      },
    ],
    faqs: [
      { q: "What can AI automation do for a small business in Chennai?", a: "Reply to every WhatsApp, email or web enquiry within seconds, book appointments into your calendar, send invoices and payment reminders, chase renewals, collect documents, log orders to a sheet, and send you a weekly summary. A dental clinic's AI receptionist and a Chennai Company Secretary's compliance reminders are two of the nine systems live today." },
      { q: "Do I have to change my software?", a: "No. The systems are built on what you already use: WhatsApp Business, Google Sheets, your CRM, Cal.com, Razorpay or Stripe." },
      { q: "Who owns the automation?", a: "You do. Every workflow lives in your accounts, and nothing sits in a vendor account you can't open." },
      { q: "What happens when the AI isn't sure?", a: "A person handles it. The dental clinic's receptionist, for example, hands off to the front desk by SMS when a human is needed." },
      { q: "Can I learn to build this myself?", a: "Yes, through the AI Accelerator: a one-to-one AI mentorship with no fixed syllabus, in person at your office in India or remote over live video sessions." },
    ],
    links: [
      { t: "See all nine systems", h: "/systems/" },
      { t: "Lead generation in Chennai", h: "/chennai/lead-generation/" },
      { t: "Why clinics lose patients after hours", h: "/blog/dental-clinic-missed-calls-after-hours/" },
      { t: "The AI Accelerator", h: "/pricing/#accelerator" },
    ],
    quote: { text: "Frankly speaking, I am not that tech savvy. I was not sure where to start. Jothi Swaroop designed a course content specifically for me — now I am very confident of using AI tools.", name: "D Balaji", role: "Centralised AC design, BSHIP Chennai Tycoons" },
  },
  {
    slug: "ai-video-ads",
    name: "AI video ads",
    serviceType: "AI video ad production",
    title: "AI Video Ads & AI UGC in Chennai, Made From Product Photos | Jothi Swaroop",
    description: "AI video ads in Chennai: creator-style AI UGC and studio-look commercials made from your product photos, in Tamil, English and more. A free sample ad first.",
    h1: "AI video ads in Chennai, made from the product photos you already have",
    answer:
      "Jothi Swaroop makes AI video ads in Chennai: creator-style AI UGC videos and studio-look product commercials, generated from a brand's product photos and written to be tested on Meta. Films have been made for Top-5 El Alimentos, House of Vummudi and the VROOM 2026 sponsors, with voiceovers in Tamil, Hindi, Telugu, Malayalam, Kannada, English and more.",
    proof: [
      { value: "2", label: "AI commercials for Top-5 El Alimentos, an FMCG food brand", href: "/creative-lab/" },
      { value: "6+", label: "languages for voiceovers, Tamil included", href: "/creative-lab/" },
      { value: "48 h", label: "for a free sample ad of your product, no call needed", href: "/creative-lab/#free" },
    ],
    sections: [
      {
        h: "Two kinds of ad",
        p: [
          "AI UGC: a creator-style video where a person on camera holds the product and talks about it, the format brands buy most for Instagram and Facebook because it reads like a recommendation. And the AI commercial: a finished short film with product shots, sound design and a cut for Reels and Shorts.",
          "Both start from the photos you already have. No creator to brief, no samples to ship, and a new face and script for every test, so a brand can run five UGC angles for the cost of one creator video.",
          "Why volume matters: Meta now says creative diversification, not niche targeting, is the best lever to find the most relevant audiences. In Meta's words the creative now does much of the targeting: different hooks, messages and visuals find different buyers.",
        ],
      },
      {
        h: "Made for real brands",
        p: [
          "Two commercials are live for Top-5 El Alimentos, and the House of Vummudi jewellery commercial and the VROOM 2026 sponsor film are in the same showreel. The VROOM organising committee said on camera that all their sponsors enjoyed the AI videos, and that the big brands were very appreciative.",
        ],
      },
    ],
    faqs: [
      { q: "Are AI video ads good enough to run as real ads?", a: "The two Top-5 El Alimentos films and the House of Vummudi commercial were made for real brands. The honest test is the same as for any creative: run it next to what you have and let the ad account show which one buyers respond to." },
      { q: "Can the ads be in Tamil?", a: "Yes. Voiceovers are made in Tamil, Hindi, Telugu, Malayalam, Kannada, English and more, including American, British and Australian accents for ads abroad." },
      { q: "Do I need a photo shoot?", a: "No. The ads are made from the product photos you already have." },
      { q: "Are AI UGC ads allowed in India?", a: "Yes, with two conditions from ASCI's 2026 guidelines: label any synthetic influencer or ambassador, and never use an AI presenter to fake a customer testimonial, label or no label." },
      { q: "How do I see what it would look like for my product?", a: "Ask for a free sample ad on Creative Lab: send your product link or a photo, and a 15-second sample comes back within 48 hours. No call, no charge." },
    ],
    links: [
      { t: "See the films on Creative Lab", h: "/creative-lab/" },
      { t: "AI UGC ads: the benefits and the line", h: "/blog/ai-ugc-ads-benefits-limits/" },
      { t: "Digital marketing in Chennai", h: "/chennai/digital-marketing/" },
      { t: "Lead generation in Chennai", h: "/chennai/lead-generation/" },
    ],
    quote: { text: "They did posters, email automation, AI videos — all our sponsors enjoyed the AI videos. All the big brands were very appreciative.", name: "VROOM 2026 organising committee", role: "B-SHIP Chennai Tycoons · Vysya Rally of Our Madras" },
    sources: [
      { t: "The Creative Advantage: Diversification with Meta Andromeda", h: "https://business.meta.com/news/the-creative-advantage-unlocking-the-power-of-diversification-with-meta-andromeda/", publisher: "Meta for Business" },
      { t: "Guidelines for Responsible Labelling of Synthetically Generated Content in Advertising (press release)", h: "https://www.ascionline.in/wp-content/uploads/2026/09/Press-Release_Guidelines-for-Responsible-Labelling-of-Synthetically-Generated-Content-in-Advertising.pdf", publisher: "Advertising Standards Council of India" },
    ],
  },
];
