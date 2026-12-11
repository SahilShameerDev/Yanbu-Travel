export type PolicyItem =
  | string
  | {
      label: string;
      text?: string;
      links?: { text: string; href: string }[];
    };

export type PolicySection = {
  heading: string;
  paragraphs?: string[];
  list?: PolicyItem[];
};

const para =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";

export const loremSections: PolicySection[] = [
  {
    heading: "Lorem Ipsum Dolor",
    paragraphs: [para, para],
  },
  {
    heading: "Consectetur Adipiscing",
    paragraphs: [para],
    list: [
      "Lorem ipsum dolor sit amet consectetur.",
      "Sed do eiusmod tempor incididunt ut labore.",
      "Ut enim ad minim veniam quis nostrud.",
    ],
  },
  {
    heading: "Sed Do Eiusmod",
    paragraphs: [para, para],
  },
];
