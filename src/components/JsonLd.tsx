import { siteConfig } from "@/lib/siteConfig";
import { faqItems } from "@/lib/faqData";
import { menuSections } from "@/lib/menuData";

function RestaurantJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": ["Restaurant", "Bakery"],
    "@id": `${siteConfig.url}/#restaurant`,
    alternateName: ["Sandy Buns", "Sandy Buns Bakery", "Sandy Buns Roatan"],
    name: siteConfig.name,
    image: `${siteConfig.url}/images/og.jpg`,
    url: siteConfig.url,
    telephone: siteConfig.phone,
    description: siteConfig.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: "West End, Roatán",
      addressRegion: "Islas de la Bahía",
      addressCountry: "HN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.coordinates.lat,
      longitude: siteConfig.coordinates.lng,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"].filter(
          (_, day) => !siteConfig.hours.closedDays.includes(day)
        ),
        opens: "08:00",
        closes: "15:00",
      },
    ],
    servesCuisine: [
      "American",
      "Bakery",
      "Breakfast",
      "Tex-Mex",
      "Comfort Food",
    ],
    logo: `${siteConfig.url}/images/sandy-buns-logo.jpg`,
    priceRange: "$2-$17",
    menu: `${siteConfig.url}/menu`,
    acceptsReservations: "No",
    paymentAccepted: "Cash, Credit Card, Debit Card, PayPal, Bank transfer",
    currenciesAccepted: "USD, HNL",
    sameAs: [siteConfig.social.facebook, siteConfig.social.instagram, siteConfig.social.tripadvisor],
    hasMap: siteConfig.googleMapsUrl,
    areaServed: "Roatán",
    knowsLanguage: ["en", "es"],
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Free WiFi", value: true },
      { "@type": "LocationFeatureSpecification", name: "Dog Friendly", value: true },
      { "@type": "LocationFeatureSpecification", name: "Outdoor Seating", value: true },
      { "@type": "LocationFeatureSpecification", name: "Takeout", value: true },
    ],
    hasMenu: {
      "@type": "Menu",
      name: "Sandy Buns Full Menu",
      url: `${siteConfig.url}/menu`,
      hasMenuSection: menuSections.map((section) => ({
        "@type": "MenuSection",
        name: section.title,
        hasMenuItem: section.categories
          .flatMap((c) => c.items)
          .map(({ name, description, price }) => ({
            "@type": "MenuItem",
            name,
            description,
            ...(price && {
              offers: { "@type": "Offer", price: price.match(/\d+/)?.[0], priceCurrency: "USD" },
            }),
          })),
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

function WebSiteJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

function BreadcrumbJsonLd({
  items,
}: {
  items: { name: string; href: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.href}`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

function FAQJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export { RestaurantJsonLd, WebSiteJsonLd, BreadcrumbJsonLd, FAQJsonLd };
