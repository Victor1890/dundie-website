export const hero = {
  title: "TODO: headline",
  subtitle: "TODO: supporting sentence",
  cta: { label: "Get started", href: "/#features" },
};

export interface Feature {
  title: string;
  description: string;
}

export const features: Feature[] = [
  { title: "Feature one", description: "TODO" },
  { title: "Feature two", description: "TODO" },
  { title: "Feature three", description: "TODO" },
];

export interface FaqEntry {
  question: string;
  answer: string;
}

export const faq: FaqEntry[] = [{ question: "TODO: question?", answer: "TODO: answer." }];
