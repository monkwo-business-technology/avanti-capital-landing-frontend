/**
 * Illustrative stock photography (Pexels License — free for commercial use, no attribution required; credited anyway).
 * The people shown are NOT Avanti staff or clients: never caption, name or quote them. Alt text describes the scene only.
 * Full credits: content/image-credits.md. TODO(content): replace with Avanti's own photography.
 */
export type SiteImage = { src: string; alt: string; width: number; height: number; photographer: string; source: string };

export const images = {
  officeMeeting: {
    src: "/images/lagos-office-meeting.jpg",
    alt: "Business professionals in a meeting around a table in a bright office",
    width: 2400,
    height: 1600,
    photographer: "Ninthgrid",
    source: "https://www.pexels.com/photo/business-meeting-in-lagos-office-setting-30688596/",
  },
  shopkeeper: {
    src: "/images/shopkeeper-abuja-market.jpg",
    alt: "Shopkeeper leaning on the counter of a well-stocked neighbourhood store",
    width: 1600,
    height: 2400,
    photographer: "Muhammad-Taha Ibrahim",
    source: "https://www.pexels.com/photo/local-shopkeeper-posing-in-abuja-market-30019730/",
  },
  teamLaptop: {
    src: "/images/team-collaboration-lagos.jpg",
    alt: "Three colleagues reviewing information on a laptop together",
    width: 2400,
    height: 1600,
    photographer: "Ninthgrid",
    source: "https://www.pexels.com/photo/team-collaboration-meeting-in-lagos-office-30689114/",
  },
  professionals: {
    src: "/images/professionals-laptops-lagos.jpg",
    alt: "Two smiling professionals standing back to back with arms folded",
    width: 2400,
    height: 1711,
    photographer: "Ninthgrid",
    source: "https://www.pexels.com/photo/empowered-women-smiling-back-to-back-indoors-30689319/",
  },
  advisory: {
    src: "/images/advisory-meeting.jpg",
    alt: "Advisor in a one-to-one meeting, taking notes across a desk",
    width: 2400,
    height: 1600,
    photographer: "Yvcx Sanchez",
    source: "https://www.pexels.com/photo/business-meeting-discussion-at-office-table-33293770/",
  },
  handshake: {
    src: "/images/handshake-lagos-cafe.jpg",
    alt: "Business people shaking hands at the start of a meeting in a café",
    width: 2400,
    height: 1600,
    photographer: "Ninthgrid",
    source: "https://www.pexels.com/photo/business-team-meeting-with-handshakes-in-lagos-cafe-30677598/",
  },
  conversation: {
    src: "/images/conversation-lagos-cafe.jpg",
    alt: "Two women in conversation at a café table with a laptop",
    width: 2400,
    height: 1600,
    photographer: "Ninthgrid",
    source: "https://www.pexels.com/photo/two-women-sharing-a-conversation-in-lagos-coffee-shop-30690400/",
  },
  lagosAerial: {
    src: "/images/lagos-aerial.jpg",
    alt: "Aerial view of Lagos with high-rise buildings and the ocean on the horizon",
    width: 2400,
    height: 1599,
    photographer: "onaopemipo Rufus",
    source: "https://www.pexels.com/photo/aerial-view-of-lagos-cityscape-with-ocean-horizon-32656347/",
  },
  waterfrontTower: {
    src: "/images/lagos-waterfront-tower.jpg",
    alt: "Glass office tower on the Lagos waterfront",
    width: 1675,
    height: 2400,
    photographer: "Justbeingblythe",
    source: "https://www.pexels.com/photo/modern-skyscraper-by-lagos-waterfront-35329736/",
  },
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;

/** Photo for each service (keys match `services[].id`). */
export const serviceImages: Record<string, ImageKey> = {
  "money-lending": "shopkeeper",
  "fund-raising": "teamLaptop",
  "fund-management": "professionals",
  "business-advisory": "advisory",
};

/** Photo for each "why choose us" reason, in order. */
export const reasonImages: ImageKey[] = ["advisory", "conversation", "teamLaptop", "handshake", "shopkeeper", "officeMeeting"];

export const photographers = [...new Set(Object.values(images).map((i) => i.photographer))];
