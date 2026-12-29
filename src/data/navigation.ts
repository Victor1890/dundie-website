import { site } from "./site";

export interface NavLink {
  label: string;
  href: string;
}

export const navigation: NavLink[] = [
  { label: "How it works", href: "/#how" },
  { label: "Features", href: "/#features" },
  { label: "Under the hood", href: "/#system" },
  { label: "Open source", href: "/#open" },
  { label: "Changelog", href: "/changelog" },
];

export const headerAction: NavLink = { label: "View on GitHub", href: site.links.github };

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Product",
    links: [
      { label: "How it works", href: "/#how" },
      { label: "Features", href: "/#features" },
      { label: "Under the hood", href: "/#system" },
      { label: "Changelog", href: "/changelog" },
    ],
  },
  {
    title: "Open source",
    links: [
      { label: "GitHub", href: site.links.github },
      { label: "PersonaPlex", href: site.links.huggingface },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "MIT License", href: site.links.github },
    ],
  },
];

export const simpleFooterLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "GitHub", href: site.links.github },
  { label: "Changelog", href: "/changelog" },
  { label: "Privacy", href: "/privacy" },
  { label: "MIT License", href: site.links.github },
];
