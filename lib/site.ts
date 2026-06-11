export const site = {
  name: "5 Minutes Convenience Store",
  shortName: "5 Minutes",
  tagline: "Your neighbourhood stop on Central Ave",
  phoneDisplay: "(306) 979-5166",
  phoneHref: "tel:+13069795166",
  address: {
    line1: "1100A Central Ave",
    line2: "Saskatoon, SK S7N 2H1",
    full: "1100A Central Ave, Saskatoon, SK S7N 2H1",
  },
  mapsEmbed:
    "https://www.google.com/maps?q=1100A%20Central%20Ave%2C%20Saskatoon%2C%20SK%20S7N%202H1&output=embed",
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=1100A+Central+Ave+Saskatoon+SK+S7N+2H1",
  delivery: {
    skipTheDishes:
      "https://www.skipthedishes.com/five-minutes-convenience-store-central-ave?utm_source=google&utm_medium=cpc&utm_campaign=CM_S_G_CAN_EN_[GROC]_[ENGM]_INDIE_Convenience_~GSA5J~_National&utm_campaignid=22815926796&adj_tracker=o6dvmeq&adj_campaign=22815926796&gad_source=1&gad_campaignid=22815926796&gbraid=0AAAAAD3ULIWaVUXCDJYDMy8ZOEKfB8t2x&gclid=Cj0KCQjwlqTRBhCBARIsANrkrxhufy1TJOKObJl9_jN--aeZex6KoMl10nspi0W8zqNlc8BRD_jWMHkaAiNAEALw_wcB",
    uberEats:
      "https://www.ubereats.com/ca/store/5-minutes-convenience-store-central-ave/HxeXa5USUryIvFwHtP3OOA?srsltid=AfmBOorHQAkBAqt5UrMo0EhBL8ZuShZOBKjiLgF_phSSjNIHtGPcxj_q",
  },
} as const;

export type DayHours = {
  label: string;
  open: string;
  close: string;
  /** 0 = Sunday ... 6 = Saturday, used to detect "open now" */
  days: number[];
};

export const hours: DayHours[] = [
  { label: "Monday – Friday", open: "7:00 AM", close: "11:00 PM", days: [1, 2, 3, 4, 5] },
  { label: "Saturday – Sunday", open: "8:00 AM", close: "11:00 PM", days: [0, 6] },
];

export type ProductGroup = {
  title: string;
  description: string;
  image: string;
  items: string[];
};

export const productGroups: ProductGroup[] = [
  {
    title: "Snacks & Candy",
    description: "Chips, chocolate and treats for any craving.",
    image: "/store/products/snacks.png",
    items: ["Chips", "Chocolate", "Candy", "Nuts & jerky"],
  },
  {
    title: "Cold Drinks",
    description: "A full wall of coolers, plus fresh fountain pop.",
    image: "/store/products/drinks.png",
    items: ["Pop", "Energy drinks", "Juice & water", "Slush"],
  },
  {
    title: "Fresh Coffee",
    description: "Coffee, cappuccino and masala chai, brewed all day.",
    image: "/store/products/coffee.png",
    items: ["Drip coffee", "Cappuccino", "Masala chai", "Hot chocolate"],
  },
  {
    title: "Bakery & Deli",
    description: "Fresh-baked goods and ready-to-eat bites.",
    image: "/store/products/bakery.png",
    items: ["Donuts", "Pastries", "Sandwiches", "Hot snacks"],
  },
  {
    title: "Dairy & Frozen",
    description: "The everyday basics, chilled and frozen.",
    image: "/store/products/dairy.png",
    items: ["Milk & eggs", "Ice cream", "Frozen meals", "Bagged ice"],
  },
  {
    title: "Essentials & ATM",
    description: "Household must-haves, lottery and an on-site ATM.",
    image: "/store/products/essentials.png",
    items: ["Household", "Lottery", "Misc.", "ATM"],
  },
];

export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  {
    question: "Where are you located?",
    answer: "1100A Central Ave, Saskatoon — with parking out front.",
  },
  {
    question: "What are your hours?",
    answer: "Mon–Fri 7 AM–11 PM, Sat–Sun 8 AM–11 PM. Open every day.",
  },
  {
    question: "Do you offer delivery?",
    answer: "Yes — order on Uber Eats or SkipTheDishes.",
  },
  {
    question: "Do you have an ATM?",
    answer: "Yes, there's an on-site ATM in the store.",
  },
  {
    question: "Do you serve fresh coffee?",
    answer: "Yes — drip coffee, cappuccino and masala chai, all day.",
  },
  {
    question: "Do you sell lottery tickets?",
    answer: "We do, along with everyday essentials and household items.",
  },
];
