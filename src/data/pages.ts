/** Every indexable page. Sitemap, SEO tests and the dist check read this list. */
export interface PageMeta {
  path: string;
  title: string;
  description: string;
}

export const pages: PageMeta[] = [
  {
    path: "/",
    title: "Dundie | Practice speaking English with Emma",
    description:
      "Talk with Emma, an open-source AI English teacher. She listens, replies instantly and fixes your mistakes as you speak. Run it on your own GPU.",
  },
  {
    path: "/privacy",
    title: "Privacy | Dundie",
    description:
      "Dundie is open source and you run it yourself, so your voice stays on your own machines. Here is exactly what that means.",
  },
];

/** Not indexable, so it is not in `pages`. */
export const notFoundPage = {
  path: "/404",
  title: "Page not found | Dundie",
  description:
    "The link may be broken, or the page may have moved. Dundie is still being built, so some pages don't exist yet.",
};
