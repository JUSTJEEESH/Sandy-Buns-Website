import { siteConfig } from "@/lib/siteConfig";
import { PinIcon, WhatsAppIcon } from "./icons";
import OpenStatus from "./OpenStatus";

const { hours } = siteConfig;

const facts = [
  ["Where", "On the main road through West End. Walking from Half Moon Bay, look left for the blue porch with a bun on the roof."],
  ["Hours", `${hours.days}, ${hours.time}. ${hours.closedText}. Come early, things sell out.`],
  ["Paying", "Cash (US dollars or lempiras), PayPal or bank transfer. No cards."],
  ["Good to know", "Dog-friendly patio, free WiFi, bottomless coffee and a take-a-book, leave-a-book shelf. No reservations."],
];

/** Map and practical details. Shared by the home and visit pages. */
export default function FindUs() {
  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
      <div>
        <OpenStatus className="text-lg text-sun" />
        <dl className="mt-5">
          {facts.map(([term, text]) => (
            <div key={term} className="border-t-2 border-white/25 py-5 sm:grid sm:grid-cols-[9rem_1fr] sm:gap-4">
              <dt className="font-display text-xl">{term}</dt>
              <dd className="text-white/95 max-sm:mt-1">{text}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href={siteConfig.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn-sun">
            <PinIcon /> Get directions
          </a>
          <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-line">
            <WhatsAppIcon /> WhatsApp us
          </a>
        </div>
        <p className="mt-6">
          Prefer to call?{" "}
          <a href={siteConfig.phoneHref} className="link whitespace-nowrap">{siteConfig.phone}</a>
        </p>
      </div>
      <iframe
        src="https://maps.google.com/maps?q=Sandy+Buns+Bakery+%26+Cafe+West+End+Roatan&t=&z=17&ie=UTF8&iwloc=&output=embed"
        className="h-[420px] w-full rounded-[2rem] bg-sea-deep lg:h-full lg:min-h-[520px]"
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Map showing Sandy Buns on the main road in West End, Roatán"
      />
    </div>
  );
}
