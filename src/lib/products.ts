export interface Book {
  id: string;
  title: string;
  author: string;
  price: number; // default digital price
  priceDigital: number;
  pricePhysical: number;
  image: string;
  images: string[];
  description: string;
  previewText?: string[];
}

export const BOOKS: Book[] = [
  {
    id: "kingdom-power-and-blessing",
    title: "Kingdom Power and Blessing",
    author: "Joseph Adeniran",
    price: 15000,
    priceDigital: 15000,
    pricePhysical: 20000,
    image: "/KINGDOM, POWER AND BLESSING.jpeg",
    images: [
      "/KINGDOM, POWER AND BLESSING.jpeg",
      "/KINGDOM, POWER AND BLESSING2.jpeg",
      "/KINGDOM, POWER AND BLESSING MOCKUP.jpeg",
      "/KINGDOM, POWER AND BLESSING BACK PAGE.jpeg"
    ],
    description: "Unlock the spiritual principles of dominion and prosperity in the kingdom.",
    previewText: [
      "The concept of the Kingdom is not merely a religious sentiment but a blueprint for celestial governance on earth. To understand Kingdom power, one must first align with the heartbeat of the Sovereign. Power without alignment is chaos, but power within the structure of divine blessing is the catalyst for true transformation.",
      "In this chapter, we explore how blessing is not just an addition of material wealth, but a spiritual empowerment that enables you to prosper in every season of life. When you walk in the blessing, the environment bows to your mandate, and you become a dispenser of the very life and authority you have received from the throne."
    ]
  },
  {
    id: "leading-minds",
    title: "The Leading Mind",
    author: "Joseph Adeniran",
    price: 15000,
    priceDigital: 15000,
    pricePhysical: 20000,
    image: "/THE LEADING MIND.jpeg",
    images: [
      "/THE LEADING MIND.jpeg",
      "/THE LEADING MIND2.jpeg",
      "/THE LEADING MIND2 BACKPAGE.jpeg"
    ],
    description: "Master the psychology of leadership and influence to shape the future.",
    previewText: [
      "Leadership starts between the ears. Before you can lead a multitude, you must first master the inner landscape of your own thoughts. The leading mind is one that has been disciplined to see possibilities where others see walls, and to remain calm in the eye of the storm.",
      "This book delves into the cognitive architecture of influential leaders. We examine how focus, empathy, and strategic thinking combine to create a leadership presence that is both commanding and compassionate. Shaping the future requires a mind that is constantly renewing itself through wisdom and intentional action."
    ]
  },
  {
    id: "one-of-a-kind",
    title: "One of a Kind",
    author: "Joseph Adeniran",
    price: 10000,
    priceDigital: 10000,
    pricePhysical: 15000,
    image: "/ONE OF A KIND2.jpeg",
    images: [
      "/ONE OF A KIND2.jpeg",
      "/ONE OF A KIND.jpeg",
      "/ONE OF A KIND BACKPAGE.jpeg"
    ],
    description: "Discover your unique identity and purpose to stand out in a noisy world.",
    previewText: [
      "You were not created to be a carbon copy of someone else. In a world that constantly pressures us to conform, the greatest act of courage is to be authentically you. Your unique identity is your greatest competitive advantage and your most profound gift to humanity.",
      "Finding your purpose is not a destination but a journey of unveiling. As you strip away the expectations of others, you begin to see the distinct patterns of your own design. This book is a guide to that unveiling, helping you to stand tall in your uniqueness and make the impact only you can make."
    ]
  },
  {
    id: "the-rod-of-strength",
    title: "The Rod of Strength",
    author: "Joseph Adeniran",
    price: 10000,
    priceDigital: 10000,
    pricePhysical: 15000,
    image: "/THE ROD OF STRENGTH.jpeg",
    images: [
      "/THE ROD OF STRENGTH.jpeg",
      "/THE ROD OF STRENGTH2.jpeg",
      "/THE ROD OF STRENGTH BACKPAGE.jpeg"
    ],
    description: "Harness the power of inner strength and spiritual authority.",
    previewText: [
      "Strength is not always about the volume of your voice or the size of your stature. True strength is a quiet confidence that emanates from a deep connection to your source. The Rod of Strength symbolizes the authority that comes from being rooted in principle and guided by spirit.",
      "When challenges arise, the resilient leader does not break; they bend and bounce back with greater momentum. This chapter teaches you how to cultivate an inner fortress that remains unshakeable in the face of adversity. By harnessing your spiritual authority, you can lead with a peace that surpasses understanding."
    ]
  },
];

export const MENTORSHIP_PRICES = {
  SINGLE_SESSION: 60000,
  DOUBLE_SESSION: 100000,
};

