"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import clsx from "clsx";
import { offers, site, audit } from "@/lib/content";
import { calHref } from "@/lib/submit";
import { useDetectedMarket, type Market } from "@/lib/market";
import { fillClass } from "@/components/Button";
import Icon from "@/components/Icon";

/** The colour of whatever the card lies on, so the perforation notches cut through to it. */
const GROUND = { field: "#005c42", stock: "#f3f4ee", alt: "#e8ebe2" } as const;

/**
 * The business reply card: the free first step, as the tear-off card every rate card carries.
 * Abroad it is the free Bottleneck Audit. Until 20 Dec 2026 it was the free-AI-ad request; that moved to Creative Lab
 * with the rest of the AI video work (Jothi). In India the first step is a WhatsApp message, so the card carries those.
 */
export default function ReplyCard({ ground = "field", market = "auto", className }: { ground?: keyof typeof GROUND; market?: Market | "auto"; className?: string }) {
  const detected = useDetectedMarket();
  const india = market === "auto" ? detected === "inr" : market === "inr";
  // AI films are sold on Creative Lab, not on the main site (Jothi, 20 Dec 2026).
  const inr = offers.inr.offers.filter((o) => o.id !== "films-in");

  return (
    <div className={clsx("reply-card", className)} style={{ "--under-card": GROUND[ground] } as CSSProperties}>
      <div className="stub salmon flex items-start justify-between gap-6 px-6 pb-5 pt-6 md:px-8">
        <div>
          <p className="label">Business reply card</p>
          <p className="mt-1 text-sm">To {site.name}, Chennai</p>
        </div>
        <div className="flex items-stretch gap-2" aria-hidden>
          <div className="flex w-9 flex-col justify-between py-0.5">
            {[0, 1, 2, 3, 4].map((i) => <span key={i} className="block h-[3px] bg-ink" />)}
          </div>
          <p className="border border-ink px-2.5 py-1.5 text-center text-[0.625rem] font-bold uppercase leading-tight tracking-[0.06em]">No payment<br />necessary<br />first step free</p>
        </div>
      </div>
      <div className="relative">
        <div className="body salmon px-6 pb-7 pt-6 md:px-8 md:pb-8">
          {india ? (
            <>
              <h3 className="display text-[1.75rem]">The first step is free.</h3>
              <ul className="mt-2">
                {inr.map((o) => (
                  <li key={o.id} className="border-b border-ink py-5 last:border-b-0 last:pb-0">
                    <p className="font-semibold">{o.name}</p>
                    <p className="mt-1 text-[0.9375rem]">{o.free}</p>
                    <a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(o.ask ?? `Hi Jothi, I saw the ${o.name} on your site.`)}`} target="_blank" rel="noreferrer" className={clsx(fillClass, "mt-4 w-full")}>
                      {o.cta.label} on WhatsApp <Icon name="arrow-up-right" />
                    </a>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <>
              <h3 className="display text-[1.75rem]">The first step is free.</h3>
              <p className="mt-3 text-[0.9375rem]">{audit.sub}</p>
              <Link href="/audit/?s=reply" className={clsx(fillClass, "mt-7 w-full")}>
                Start the free audit <Icon name="arrow" />
              </Link>
              <p className="mt-6 border-t border-ink pt-4 text-sm font-semibold">
                <a href={calHref(site.calendar, { notes: "From the reply card" })} target="_blank" rel="noreferrer" className="underline">Or book a call</a>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
