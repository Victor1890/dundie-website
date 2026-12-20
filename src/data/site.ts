export const site = {
  name: "Dundie",
  // TODO: production URL. Must match `site` in astro.config.mjs and public/robots.txt.
  url: "https://example.com",
  locale: "en",
  // TODO: add public/og.png (1200x630). The tag points here until the file exists.
  ogImage: "/og.png",
  links: {
    github: "https://github.com/Victor1890/dundie",
    issues: "https://github.com/Victor1890/dundie/issues",
    huggingface: "https://huggingface.co/nvidia/personaplex-7b-v1",
    paper: "https://arxiv.org/abs/2602.06053",
  },
} as const;
