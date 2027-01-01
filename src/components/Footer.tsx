import Link from "next/link";
import { guides } from "@/lib/guides";
import { siteConfig } from "@/lib/siteConfig";
import { LogoMark, Wordmark } from "./Logo";
import FloatingArmadillo from "./FloatingArmadillo";
import { Waves } from "./art";

const external = { target: "_blank", rel: "noopener noreferrer" };
const item = "inline-block py-1.5 hover:underline underline-offset-4";

export default function Footer() {
  return (
    <footer className="relative bg-sea-deep text-white">
      {/* Howdy, fellow Aggie! Gig 'Em from the island. */}
      <FloatingArmadillo />
      <div className="pointer-events-none absolute inset-x-0 bottom-full h-8 overflow-hidden">
        <Waves color="#06434E" className="drift h-16 w-[200%]" />
      </div>
      <div className="wrap grid gap-12 pb-12 pt-16 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div>
          <div className="grid h-36 w-36 place-items-center rounded-full bg-foam">
            <LogoMark className="w-28" />
          </div>
          <Wordmark className="mt-6 h-10 w-auto max-w-full" />
          <p className="mt-4 max-w-xs text-white/85">Famous cinnamon buns and big Texas-style breakfasts in West End, Roatán.</p>
        </div>
        <nav aria-label="Footer">
          <h2 className="mb-3 text-xl text-sun">Explore</h2>
          <ul>
            <li><Link className={item} href="/menu">Menu</Link></li>
            <li><Link className={item} href="/about">Our story</Link></li>
            <li><Link className={item} href="/visit">Visit us</Link></li>
            {guides.map((g) => (
              <li key={g.slug}><Link className={item} href={`/${g.slug}`}>{g.label}</Link></li>
            ))}
            <li><Link className={item} href="/es" hrefLang="es" lang="es">Español</Link></li>
          </ul>
        </nav>
        <div>
          <h2 className="mb-3 text-xl text-sun">Come by</h2>
          <p className="py-1.5">{siteConfig.address.street}, Roatán</p>
          <p className="py-1.5">
            {siteConfig.hours.days}
            <br />
            {siteConfig.hours.time}. {siteConfig.hours.closedText}.
          </p>
        </div>
        <div>
          <h2 className="mb-3 text-xl text-sun">Say hello</h2>
          <ul>
            <li><a className={item} href={siteConfig.phoneHref}>{siteConfig.phone}</a></li>
            <li><a className={item} href={siteConfig.whatsappUrl} {...external}>WhatsApp</a></li>
            <li><a className={item} href={siteConfig.social.instagram} {...external}>Instagram</a></li>
            <li><a className={item} href={siteConfig.social.facebook} {...external}>Facebook</a></li>
          </ul>
        </div>
      </div>
      <p className="wrap pb-28 text-[15px] text-white/80 md:pb-10">
        &copy; {new Date().getFullYear()} {siteConfig.name}. Gig &apos;Em.
      </p>
    </footer>
  );
}
