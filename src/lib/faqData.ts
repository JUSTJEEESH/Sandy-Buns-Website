import { siteConfig } from "./siteConfig";

const { hours } = siteConfig;

export const faqItems = [
  {
    question: "What are your hours?",
    answer:
      `We're open ${hours.days}, ${hours.time}. ${hours.closedText}. Holiday hours get posted on our Facebook page.`,
  },
  {
    question: "Do you serve breakfast all day?",
    answer:
      "Yes! Our full breakfast menu is available from open to close. Cinnamon buns, Texas Benedict, biscuits and gravy, all day long.",
  },
  {
    question: "Where are you located in West End?",
    answer:
      "We're on the main road through West End, Roatán. If you're walking from Half Moon Bay, look on your left for the bright blue porch with a giant bun on the roof. You can't miss the smell of fresh cinnamon buns.",
  },
  {
    question: "Do you take reservations?",
    answer:
      "We don't take reservations; it's first come, first served. We recommend arriving early, especially on busy mornings. Things do sell out!",
  },
  {
    question: "Is Sandy Buns dog friendly?",
    answer:
      "Absolutely! Well-behaved pups are welcome on our patio. We love dogs almost as much as we love cinnamon buns.",
  },
  {
    question: "What's your most popular dish?",
    answer:
      "The Mother Clucker is our #1 seller: an open-faced cheddar jalapeno biscuit piled with garlic cheese potatoes, scrambled eggs, sausage gravy, and fried hot honey chicken. The cinnamon buns are what made us famous. Get both.",
  },
  {
    question: "Do you have vegetarian options?",
    answer:
      "Yes! We have avocado toast, a veggie sandwich on fresh-baked baguette, a cold veggie wrap, and several sides. We can also modify many items, just ask.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept cash in both US dollars and Honduran lempiras. We also accept PayPal and bank transfers. We do not accept credit or debit cards at this time.",
  },
  {
    question: "Do you have WiFi?",
    answer:
      "Yes, free WiFi for all customers. Perfect for planning your next dive or just scrolling while you wait for your food.",
  },
  {
    question: "Can I order takeout?",
    answer:
      "Yes! You can order in person or message us on WhatsApp to place a takeout order. We'll have it ready when you arrive.",
  },
];
