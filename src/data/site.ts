export const site = {
  name: "Dundie",
  // TODO: production URL. Must match `site` in astro.config.mjs and public/robots.txt.
  url: "https://eternal-actions-survival-paths.trycloudflare.com",
  locale: "en",
  ogImage: "/og-image.png",
  ogImageAlt: "Dundie: an open-source English teacher you run yourself, with Emma correcting a spoken sentence.",
  logo: "/dundie-app-icon-512.png",
  themeColor: "#fff9ee",
  links: {
    github: "https://github.com/Victor1890/dundie",
    issues: "https://github.com/Victor1890/dundie/issues",
    huggingface: "https://huggingface.co/nvidia/personaplex-7b-v1",
    paper: "https://arxiv.org/abs/2602.06053",
  },
} as const;
