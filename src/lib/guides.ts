import type { DishArt } from "@/components/art";

/**
 * Pages written for what visitors actually search. Each must answer its question
 * better than the home page does, or it should not exist.
 */
export interface Guide {
  slug: string;
  /** Short name for links */
  label: string;
  title: string;
  description: string;
  h1: string;
  /** The direct answer, first thing on the page. Often what search and AI tools quote. */
  answer: string;
  art: DishArt;
  sections: { heading: string; text: string[]; links?: { label: string; href: string }[] }[];
  /** Names must match menuData exactly; the build fails otherwise. */
  dishes: string[];
  quote: { text: string; by: string };
}

export const guides: Guide[] = [
  {
    slug: "breakfast-roatan",
    label: "Breakfast in Roatán",
    title: "Breakfast in West End, Roatán, Served All Day",
    description:
      "Looking for breakfast in Roatán? Sandy Buns in West End serves Texas-size plates, biscuits and gravy, burritos and cinnamon buns all day from 8am. Full prices inside.",
    h1: "Breakfast in Roatán, served all day",
    answer:
      "Sandy Buns is a bakery and cafe on the main road in West End, Roatán. Breakfast starts at 8am and runs until we close at 3pm, Monday to Saturday. Breakfast sandwiches and burritos start at $5, and the biggest breakfast plates are $14 and $15.",
    art: "mother-clucker",
    sections: [
      {
        heading: "What should I order?",
        text: [
          "First visit: the Mother Clucker, our number one seller. It's a cheddar jalapeño biscuit under garlic cheese potatoes, scrambled eggs, sausage gravy and hot honey chicken.",
          "Smaller appetite: a BOB sandwich or a breakfast burrito, both $5. Something lighter: avocado toast on our own 9-grain bread.",
          "Rough night? We have a sandwich called exactly that.",
        ],
      },
      {
        heading: "Diving this morning?",
        text: [
          "We open at 8am, so if your boat leaves early, come after. Breakfast doesn't stop at 11 here, or at noon. You can also message your order on WhatsApp and pick it up.",
        ],
      },
      {
        heading: "When is it busiest?",
        text: ["Mornings. We don't take reservations, so come early or wait for the crowd to thin out. Popular things do sell out."],
      },
    ],
    dishes: ['The "BOB" Breakfast Sandwich', "Biscuits and Gravy", "Big Timer Breakfast", "Mother Clucker", "Texas Benedict", "Breakfast Burrito", "Avocado Toast", "Bottomless Coffee"],
    quote: { text: "Best breakfast…… we are from Texas.", by: "Yajaira E, Google review, June 2026" },
  },
  {
    slug: "cinnamon-buns-roatan",
    label: "Cinnamon buns",
    title: "Famous Cinnamon Buns in Roatán, Baked Every Morning",
    description:
      "The cinnamon buns Sandy Buns is named for: baked fresh every morning in West End, Roatán. When to come, what else is in the bakery, and how to order ahead.",
    h1: "The cinnamon buns we're famous for",
    answer:
      "Sandy Buns bakes its cinnamon buns fresh every morning in West End, Roatán. They're big, glazed and easily shared. Get them at the counter from 8am, Monday to Saturday, and come early because they can sell out.",
    art: "bun",
    sections: [
      {
        heading: "Can I order cinnamon buns ahead?",
        text: [
          "Yes. Message us on WhatsApp with how many you want and when you'll pick them up. It's the safest plan for a group, a boat day or a birthday.",
          "In December we take Christmas pre-orders for cinnamon rolls and dinner rolls. Dates and prices go up on our Facebook page.",
        ],
      },
      {
        heading: "What else do you bake?",
        text: [
          "Chocolate chip cookies and brownies, plus the bread under everything else: burger buns, bagels, focaccia, 9-grain loaves and those cheddar jalapeño biscuits.",
        ],
      },
      {
        heading: "Bun or roll?",
        text: ["Same thing, and we answer to both."],
      },
    ],
    dishes: ["Famous Cinnamon Buns", "Chocolate Chip Cookies", "Brownies", "Bottomless Coffee", "Iced Coffee"],
    quote: { text: "The cinnamon bun is a must try", by: "Jeff S, Google review, July 2026" },
  },
  {
    slug: "burgers-brisket-roatan",
    label: "Burgers and brisket",
    title: "Burgers, Brisket & Texas BBQ in West End, Roatán",
    description:
      "Mesquite smoked brisket, pulled pork and handmade burgers on fresh-baked buns in West End, Roatán. See what to order for lunch at Sandy Buns, with prices.",
    h1: "Texas brisket and burgers, on an island",
    answer:
      "Sandy Buns in West End, Roatán, serves mesquite smoked brisket, smoked pulled pork and handmade burgers on buns baked in house. Burgers are $13 to $15 with fries, and brisket turns up in everything from biscuits to nachos. Lunch is served until 3pm, Monday to Saturday.",
    art: "burger",
    sections: [
      {
        heading: "Where do I start with the brisket?",
        text: [
          "The Brisket Bandito is the full experience: brisket, grilled onions and jalapeños, bacon, pico and queso. To share, get the nachos. For breakfast, get it on a biscuit with avocado and a local egg.",
          "You can also add brisket to any meal for $5, or order 4oz on its own for $7.",
        ],
      },
      {
        heading: "Why Texas BBQ in Honduras?",
        text: ["Because Tim and Shantel Dolan are from Texas, and couldn't find it here. So they made it."],
      },
      {
        heading: "Eating with a vegetarian?",
        text: ["They'll be fine. There's a blackened veggie sandwich on fresh baguette, a cold veggie wrap, and a four-cheese grilled cheese on focaccia."],
      },
    ],
    dishes: ["Original Sandy Buns Burger", "Texas 2 Step Burger", "Brisket Bandito", "Brisket Nachos", "Whiskey Tango Burrito", "El Cochinito", "Brisket Biscuit", "Veggie Sandwich"],
    quote: { text: "Crazy, given the name; you would never know they have AWESOME Beef Brisket!", by: "Russ B, Google review, June 2026" },
  },
  {
    slug: "roatan-cruise-day-food",
    label: "Cruise day food",
    title: "Where to Eat on a Roatán Cruise Day",
    description:
      "In Roatán for one day? How to get from the Coxen Hole and Mahogany Bay cruise ports to West End for breakfast or lunch, how long it takes, and when to head back.",
    h1: "One day in Roatán? Eat in West End",
    answer:
      "West End is about 20 to 25 minutes by taxi from the Port of Roatán in Coxen Hole. From Mahogany Bay, allow 30 to 60 minutes depending on traffic. Sandy Buns is on West End's main road and serves breakfast and lunch from 8am to 3pm, Monday to Saturday, so check that your ship isn't in on a Sunday.",
    art: "nachos",
    sections: [
      {
        heading: "How do I plan it?",
        text: [
          "Agree on the taxi fare, and whether it's per person or per car, before you get in. Arrange the ride back at the same time.",
          "Come for breakfast, walk it off along Half Moon Bay, then swim or snorkel. Or do the beach first and have a late lunch before 3pm.",
          "Work backwards from your all-aboard time, check whether your ship uses island time, and leave a generous cushion. Traffic gets heavier on busy ship days.",
        ],
        links: [
          { label: "See which ships are in port", href: "https://roataninsider.app/cruise-ship-schedule/" },
          { label: "Check taxi fares", href: "https://roataninsider.app/taxi-fares/" },
        ],
      },
      {
        heading: "Can I pay in dollars?",
        text: ["Yes. We take US dollars, lempiras, cards and PayPal. No need to change money for breakfast."],
      },
      {
        heading: "Short on time?",
        text: ["Message your order on WhatsApp from the taxi and we'll have it ready when you arrive."],
      },
    ],
    dishes: ["Famous Cinnamon Buns", "Mother Clucker", "Brisket Nachos", "Original Sandy Buns Burger", "Crispy Chicken Tenders", "Smoothie"],
    quote: { text: "an island go-to for a big, greasy hangover meal.", by: "Sally Sees, travel blog" },
  },
];
