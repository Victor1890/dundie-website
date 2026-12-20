/** Every indexable page. Sitemap, SEO tests and the dist check read this list. */
export interface PageMeta {
  path: string;
  title: string;
  description: string;
}

export const pages: PageMeta[] = [
  {
    path: "/",
    title: "Dundie",
    description: "TODO: home page description, 70 to 160 characters long.",
  },
];
