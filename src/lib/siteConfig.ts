const whatsappNumber = "50496756363";

/**
 * Confirmed open on Saturdays, January 2027. Some listings still say closed.
 * Flip this one value and every page, the live status and the SEO data follow.
 */
const openSaturdays = true;

export const siteConfig = {
  name: "Sandy Buns Bakery & Cafe",
  shortName: "Sandy Buns",
  description:
    "Famous cinnamon buns and big Texas-style breakfasts in West End, Roatán, Honduras. Fresh baked every morning. Breakfast served all day.",
  /** Set NEXT_PUBLIC_SITE_URL in Netlify when the custom domain is connected. Everything follows it. */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://sandybuns.netlify.app").replace(/\/$/, ""),
  /** Paste the codes from Google Search Console and Bing Webmaster Tools here. */
  verification: { google: "", bing: "" },
  phone: "+504 9675-6363",
  phoneHref: `tel:+${whatsappNumber}`,
  whatsappUrl: `https://wa.me/${whatsappNumber}`,
  whatsappOrderUrl: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hi Sandy Buns! I'd like to place a takeout order: ")}`,
  address: {
    street: "West End Road, West End",
    full: "West End Road, West End, Roatán, Honduras",
  },
  hours: {
    /** Roatán has no daylight saving time. */
    timeZone: "America/Tegucigalpa",
    opens: 8,
    closes: 15,
    /** 0 is Sunday, 6 is Saturday. */
    closedDays: openSaturdays ? [0] : [0, 6],
    days: openSaturdays ? "Monday to Saturday" : "Monday to Friday",
    closedText: openSaturdays ? "Closed Sundays" : "Closed weekends",
    time: "8am to 3pm",
  },
  coordinates: {
    lat: 16.304966887397985,
    lng: -86.59355588219465,
  },
  googleMapsUrl: "https://maps.app.goo.gl/PHSySnv1XpUqo2fH7",
  social: {
    facebook: "https://www.facebook.com/SandyBunsRoatan",
    instagram: "https://www.instagram.com/sandybunsbakerycafe",
    tripadvisor:
      "https://www.tripadvisor.com/Restaurant_Review-g303875-d7270148-Reviews-Sandy_Buns_Bakery_Cafe-West_End_Roatan_Bay_Islands.html",
  },
};
