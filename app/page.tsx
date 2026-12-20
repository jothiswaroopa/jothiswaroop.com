import Hero from "@/components/sections/Hero";
import Figures from "@/components/sections/Figures";
import Timetable from "@/components/sections/Timetable";
import Voices from "@/components/sections/Voices";
import Issuer from "@/components/sections/Issuer";
import Terms from "@/components/sections/Terms";
import Close from "@/components/sections/Close";

/**
 * The homepage is the rate card: the opening and the rates, the audited figures, how an
 * engagement runs, the voices, who issues it, the terms, and the reply card.
 * The longer sections it used to carry live on their own pages now: /work/ (every case, every screenshot,
 * every testimonial), /about (the referral chain, recognition), /services/ (what you were sold, the method),
 * /systems/ (the automations), /india/ (the Accelerator), /apply (the full application), /blog/.
 * The AI films left the homepage on 20 Dec 2026: they are sold on /creative-lab/, linked from the menu.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <Figures />
      <Timetable />
      <Voices />
      <Issuer />
      <Terms />
      <Close />
    </>
  );
}
