import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import OpenStatus from "@/components/OpenStatus";
import { PinIcon, WhatsAppIcon } from "@/components/icons";
import { Dish } from "@/components/art";
import { guides } from "@/lib/guides";
import { menuSections } from "@/lib/menuData";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";

type Props = { params: { guide: string } };

export const dynamicParams = false;
export const generateStaticParams = () => guides.map((g) => ({ guide: g.slug }));

export function generateMetadata({ params }: Props): Metadata {
  const g = guides.find((x) => x.slug === params.guide);
  return g ? pageMetadata({ title: g.title, description: g.description, path: `/${g.slug}` }) : {};
}

const allItems = menuSections.flatMap((s) => s.categories.flatMap((c) => c.items));
function dish(name: string) {
  const item = allItems.find((i) => i.name === name);
  if (!item) throw new Error(`Guide lists "${name}", which is not in menuData`);
  return item;
}

export default function GuidePage({ params }: Props) {
  const g = guides.find((x) => x.slug === params.guide);
  if (!g) notFound();

  return (
    <article>
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: g.label, href: `/${g.slug}` }]} />
      <header className="bg-sun py-12 md:py-16">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h1 className="max-w-[14ch] text-[clamp(2.75rem,6vw,5.25rem)]">{g.h1}</h1>
            <p className="mt-6 max-w-[56ch] text-lg font-medium">{g.answer}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={siteConfig.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn-ink"><PinIcon /> Get directions</a>
              <a href={siteConfig.whatsappOrderUrl} target="_blank" rel="noopener noreferrer" className="btn-line"><WhatsAppIcon /> Order ahead</a>
            </div>
            <OpenStatus className="mt-5 lg:hidden" />
          </div>
          <Dish art={g.art} className="mx-auto max-h-[24rem] w-full" />
        </div>
      </header>

      <div className="wrap band grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div className="space-y-12">
          {g.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-4xl">{s.heading}</h2>
              <div className="mt-4 max-w-[60ch] space-y-4">
                {s.text.map((t) => <p key={t}>{t}</p>)}
                {s.links?.map((l) => (
                  <p key={l.href}><a href={l.href} target="_blank" rel="noopener" className="link">{l.label} on Roatán Insider</a></p>
                ))}
              </div>
            </section>
          ))}
          <figure className="rounded-[2rem] bg-sea p-8 text-white">
            <blockquote className="font-display text-3xl leading-tight">&ldquo;{g.quote.text}&rdquo;</blockquote>
            <figcaption className="mt-4">{g.quote.by}</figcaption>
          </figure>
        </div>
        <section>
          <h2 className="text-4xl">What to order</h2>
          <ul className="mt-6 border-t-2 border-ink">
            {g.dishes.map(dish).map((d) => (
              <li key={d.name} className="border-b-2 border-ink/15 py-5">
                <div className="flex items-baseline justify-between gap-4 text-lg font-bold">
                  <h3 className="!font-body !font-bold !leading-snug">{d.name}</h3>
                  {d.price && <span className="shrink-0">{d.price}</span>}
                </div>
                <p className="mt-1 text-base">{d.description}</p>
              </li>
            ))}
          </ul>
          <Link href="/menu" className="btn-ink mt-8">See the full menu</Link>
        </section>
      </div>

      <nav aria-label="More from Sandy Buns" className="bg-sun-pale pb-32 pt-16">
        <div className="wrap">
          <h2 className="text-4xl">Keep looking around</h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {guides.filter((x) => x.slug !== g.slug).map((x) => (
              <li key={x.slug}><Link href={`/${x.slug}`} className="btn-line">{x.label}</Link></li>
            ))}
            <li><Link href="/visit" className="btn-line">Map and hours</Link></li>
          </ul>
        </div>
      </nav>
    </article>
  );
}
