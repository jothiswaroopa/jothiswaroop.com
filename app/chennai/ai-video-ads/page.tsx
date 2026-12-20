import Icon from "@/components/Icon";

/**
 * Old route (built 9 Dec 2026). On 20 Dec 2026 Jothi moved all AI video work to Creative Lab, so this page now sends
 * people and search engines there. Static hosting can't 301, so: canonical + instant meta refresh + a link.
 * Not in the sitemap (it is no longer in lib/local.ts).
 */
export const metadata = {
  title: "AI video ads — Creative Lab",
  robots: { index: false, follow: true },
  alternates: { canonical: "https://jothiswaroop.com/creative-lab/" },
};

export default function AiVideoAdsRedirect() {
  return (
    <section className="min-h-[100svh] pt-[96px]">
      <meta httpEquiv="refresh" content="0; url=/creative-lab/" />
      <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10">
        <p className="text-ink">AI video ads are made at Creative Lab. <a href="/creative-lab/" className="underline-slide text-ink">Go to Creative Lab <Icon name="arrow" size={14} className="ml-1 inline-block align-[-0.1em]" /></a></p>
      </div>
    </section>
  );
}
