import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { HeroStage, type HeroSlide } from "@/components/hero-stage";
import { SITE } from "@/lib/site";
import colorImg from "@/assets/salon-services.jpg";
import spaImg from "@/assets/hero-spa.jpg";
import salonImg from "@/assets/hero-salon.jpg";

// Hero 工廠 — H03 Kinetic Statement. Header is sticky (76px) above the hero, not over it.
// Hero round 2 sizes: phone max(440, min(560, 100svh − 196)); tablet min(70svh, 640);
// laptop/desktop min(80svh, 750), capped at 100svh − 140 so the next section peeks, never under 460.
const HERO_H =
  "h-[max(440px,min(560px,calc(100svh-196px)))] md:h-[min(70svh,640px)] lg:h-[max(460px,min(80svh,750px,calc(100svh-140px)))]";

type StatementProps = {
  issue: string;
  section: string;
  word: ReactNode;
  wordClass?: string;
  body: string;
  primary: [string, string];
  secondary?: [string, string];
  main?: boolean;
};

function Statement({ issue, section, word, wordClass = "", body, primary, secondary, main = false }: StatementProps) {
  const H = main ? "h1" : "h2";
  return (
    <div className="wrap flex h-full flex-col pb-20 pt-6 md:pb-20 md:pt-8">
      <div data-hero-in className="flex justify-between gap-3 border-b border-ivory/25 pb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-smoke md:text-[11px] md:tracking-[0.25em]">
        <span>{issue}</span>
        <span>{section}</span>
      </div>
      <div className="flex-1" />
      <H
        data-hero-title
        className={`font-semibold leading-[0.82] tracking-[-0.045em] text-ivory ${wordClass}`}
      >
        {word}
      </H>
      <div className="mt-6 flex flex-col gap-5 md:mt-8 md:flex-row md:items-end md:justify-between md:gap-10">
        <p data-hero-in className="max-w-[440px] text-[15px] leading-relaxed text-[#D8D2C8] md:text-base">{body}</p>
        <div data-hero-in className="flex flex-wrap gap-3">
          <Link to={primary[1]} className="btn-light">{primary[0]}</Link>
          {secondary &&
            (secondary[1].startsWith("tel:") ? (
              <a href={secondary[1]} className="btn-gold">{secondary[0]}</a>
            ) : (
              <Link to={secondary[1]} className="btn-gold">{secondary[0]}</Link>
            ))}
        </div>
      </div>
    </div>
  );
}

const issueNo = new Date().getFullYear() - Number(SITE.since);

const SLIDES: HeroSlide[] = [
  {
    kind: "designed", canvas: "dots", reveal: "fade", textFx: "chars",
    content: (
      <Statement
        main
        issue={`Issue Nº ${issueNo} · Est. ${SITE.since}`}
        section="Hair Salon & Day Spa"
        wordClass="text-[clamp(96px,24vw,330px)]"
        word={<>SYDNIE<span className="sr-only"> Hair Salon &amp; Day Spa</span></>}
        body="Relax. Refresh. Renew. Color, cuts, styling, extensions and spa care — your visit will leave you glowing inside and out."
        primary={["Book an Appointment", "/contact-us"]}
        secondary={["Meet the Team", "/meet-our-hairstylists"]}
      />
    ),
  },
  {
    kind: "photo", src: colorImg, alt: "Stylist checking freshly colored brunette hair", reveal: "slices", textFx: "lines",
    content: (
      <Statement
        issue="Nº 01 — Hair"
        section="Cuts · Color · Styling"
        wordClass="text-[clamp(84px,19vw,270px)]"
        word={<>Color<em className="text-champagne">.</em></>}
        body="Lived-in color, precision cuts and event styling from independent stylists who start every visit with you."
        primary={["Hair Services", "/hair-salon-services"]}
        secondary={["Our Stylists", "/meet-our-hairstylists"]}
      />
    ),
  },
  {
    kind: "photo", src: spaImg, alt: "Candlelit spa treatment room with warm towels and stones", reveal: "circle", textFx: "chars",
    content: (
      <Statement
        issue="Nº 02 — Day Spa"
        section="Massage · Facials · Nails"
        wordClass="text-[clamp(84px,19vw,270px)]"
        word={<em className="text-champagne">Unwind.</em>}
        body="Customized treatments for skin, body and mind — plus manicures and pedicures, done with care."
        primary={["Spa Services", "/spa-services-massages-facials"]}
      />
    ),
  },
  {
    kind: "photo", src: salonImg, alt: "Bright Sydnie salon floor with styling chairs and mirrors", reveal: "zoom", textFx: "blur",
    content: (
      <Statement
        issue="Nº 03 — Your Visit"
        section="Tue – Sat"
        wordClass="text-[clamp(84px,19vw,270px)]"
        word={<>Glow<em className="text-champagne">.</em></>}
        body="Book your chair this week. New guests save 10% on a first salon or spa service with our e-newsletter."
        primary={["Book Now", "/contact-us"]}
        secondary={[SITE.phone, SITE.phoneHref]}
      />
    ),
  },
];

const HomeHero = () => (
  <HeroStage
    slides={SLIDES}
    className={`bg-ink ${HERO_H}`}
    overlay="linear-gradient(180deg, rgba(18,17,16,.55) 0%, rgba(18,17,16,.3) 35%, rgba(18,17,16,.55) 65%, rgba(18,17,16,.88) 100%)"
    designedBg="radial-gradient(120% 100% at 80% 10%, #24211e 0%, #121110 60%)"
    canvasColor="#CDB088"
    accent="#CDB088"
  />
);

export default HomeHero;
