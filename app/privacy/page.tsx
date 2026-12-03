/**
 * Privacy policy for the Google OAuth app ("School Outreach", project n8n-school-oureach) that Jothi's own
 * n8n automations sign in with. Google requires a public privacy policy URL before the app can leave
 * "Testing" (where sign-ins expire every 7 days). Standalone page: not in the nav, not in the sitemap.
 */
export const metadata = {
  title: "Privacy policy — Jothi Swaroop",
  robots: { index: false, follow: false },
  alternates: { canonical: "/privacy/" },
};

const sections: { h: string; p: string[] }[] = [
  {
    h: "Who this covers",
    p: [
      "This policy covers the automation app Jothi Swaroop uses to run his own workflows on n8n, a self-hosted automation tool. The app is used only by Jothi Swaroop, on his own Google account. It is not offered to the public.",
    ],
  },
  {
    h: "What Google data the app uses",
    p: [
      "With Jothi's sign-in, the app can read and send email in his Gmail, read and update his Google Sheets, Docs and Drive files, and read and add events in his Google Calendar.",
      "It uses this access only to carry out workflows he has set up himself, such as logging enquiries in a spreadsheet, sending replies or saving files.",
    ],
  },
  {
    h: "Where the data goes",
    p: [
      "Data stays in Jothi's own Google account and on his own n8n server. It is not sold, rented or shared with anyone, and it is not used for advertising.",
      "Google user data is not used to train AI models. Use of information received from Google APIs follows the Google API Services User Data Policy, including its Limited Use requirements.",
    ],
  },
  {
    h: "How long it is kept",
    p: [
      "Workflow run logs on the n8n server are deleted automatically after 14 days. Files and sheets stay in Jothi's Google account until he deletes them.",
    ],
  },
  {
    h: "Removing access",
    p: [
      "Access can be removed at any time from Google Account, then Security, then Your connections to third-party apps and services.",
    ],
  },
  {
    h: "Contact",
    p: ["Questions about this policy: hello@jothiswaroop.com"],
  },
];

export default function Privacy() {
  return (
    <section className="min-h-[100svh] pt-[96px]">
      <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10">
        <h1 className="tracking-display text-[clamp(2.25rem,6vw,4rem)]">Privacy policy</h1>
        <p className="mt-4 text-ink">Last updated 3 December 2026</p>
        <div className="mt-12 max-w-2xl space-y-10">
          {sections.map((s) => (
            <div key={s.h}>
              <h2 className="text-xl font-semibold text-ink">{s.h}</h2>
              {s.p.map((t) => (
                <p key={t} className="mt-3 text-ink">{t}</p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
