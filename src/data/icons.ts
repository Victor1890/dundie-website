export interface IconDef {
  d: string[];
  /** Solid shape instead of an outline. */
  solid?: boolean;
}

export const icons = {
  call: { d: ["M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"] },
  "call-solid": {
    solid: true,
    d: [
      "M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z",
    ],
  },
  mic: { d: ["M9 6a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0z", "M5 11a7 7 0 0 0 14 0M12 18v3"] },
  doc: { d: ["M7 3h7l5 5v13H7z", "M14 3v5h5M10 14l2 2 4-4"] },
  wave: { d: ["M4 12h2M8 8v8M12 5v14M16 8v8M20 12h-2"] },
  chat: { d: ["M4 5h16v11H9l-5 4z", "M8.5 10.5l2 2 4-4"] },
  flask: { d: ["M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3", "M8 15h8"] },
  clock: { d: ["M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0", "M12 7v5l3 2"] },
  check: { d: ["M5 12l5 5 9-10"] },
  chevron: { d: ["M6 9l6 6 6-6"] },
} satisfies Record<string, IconDef>;

export type IconName = keyof typeof icons;
