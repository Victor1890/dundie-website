import { site } from "./site";

/** Block text is trusted HTML written in this file (inline links, emphasis). */
export type PolicyBlock = { type: "p"; html: string } | { type: "ul"; items: string[] };

export interface PolicySection {
  id: string;
  title: string;
  blocks: PolicyBlock[];
}

export const privacyIntro = {
  updated: "Last updated December 19, 2026",
  title: "Privacy",
  accent: "in plain words.",
  lead: "Dundie is open source and you run it yourself, so your voice stays on your own machines. Here is exactly what that means.",
};

export const policy: PolicySection[] = [
  {
    id: "overview",
    title: "The short version",
    blocks: [
      {
        type: "p",
        html: "Dundie is an open-source project that you run yourself. There is no Dundie server for us to send your voice to, no account to create and no database of learners.",
      },
      {
        type: "ul",
        items: [
          "Your microphone audio goes only to the server you set up, running on your own GPU.",
          "The project does not collect, sell or share personal data, because it does not operate a hosted service.",
          "You can read every line of the code to check this for yourself.",
        ],
      },
    ],
  },
  {
    id: "what",
    title: "What Dundie is",
    blocks: [
      {
        type: "p",
        html: "Dundie lets you practice spoken English with Eimy, an AI English teacher. A React client runs in your browser, a Python relay connects the call, and the PersonaPlex voice model does the talking. You download the code from GitHub and host the pieces yourself.",
      },
      {
        type: "p",
        html: "Dundie isn't hosted yet. If a hosted version launches, this page will be updated before it opens to anyone.",
      },
    ],
  },
  {
    id: "voice",
    title: "What happens to your voice",
    blocks: [
      {
        type: "p",
        html: "When you start a call, your browser asks for permission to use your microphone. While the call runs, your audio is streamed to the relay and the model server you configured, and Eimy's reply is streamed back.",
      },
      {
        type: "ul",
        items: [
          "The audio is used to hold the conversation in real time.",
          "Saved transcripts and call history are not available yet, so Dundie does not keep your calls.",
          "You can stop sharing your microphone at any time by ending the call or changing the permission in your browser.",
        ],
      },
    ],
  },
  {
    id: "collect",
    title: "What the project collects",
    blocks: [
      {
        type: "p",
        html: "Nothing. The project maintainer has no access to your audio, your conversations or your device, because they never leave the machines you run.",
      },
      {
        type: "p",
        html: "When you use GitHub or Hugging Face, those services apply their own policies and may record your visit.",
      },
    ],
  },
  {
    id: "third",
    title: "Third-party services",
    blocks: [
      {
        type: "ul",
        items: [
          "<strong>Google Fonts.</strong> This website loads its typefaces from Google Fonts, which means your browser sends a request, including your IP address, to Google.",
          `<strong>GitHub.</strong> The code lives in a public repository at <a href="${site.links.github}">github.com/Victor1890/dundie</a>.`,
          "<strong>Hugging Face and NVIDIA.</strong> You download the PersonaPlex-7B-v1 model weights from Hugging Face after accepting NVIDIA's license. Their terms apply to that download.",
        ],
      },
    ],
  },
  {
    id: "host",
    title: "If you host Dundie yourself",
    blocks: [
      {
        type: "p",
        html: "You decide where the data goes, and you are responsible for it. If other people use your copy, they are trusting you with their voice.",
      },
      {
        type: "ul",
        items: [
          "Serve the client over HTTPS. Browsers only allow microphone access on secure pages.",
          "Keep the relay and model server on a network you trust, and decide what your logs record and for how long.",
          "If you add accounts, analytics, recording or transcripts, tell your users in your own privacy notice.",
        ],
      },
    ],
  },
  {
    id: "open",
    title: "Open source and transparency",
    blocks: [
      {
        type: "p",
        html: "Dundie is released under the MIT License. Because the code is public, you don't have to take this page on trust: read it, change it, or audit what it does with audio before you run it.",
      },
    ],
  },
  {
    id: "changes",
    title: "Changes to this page",
    blocks: [
      {
        type: "p",
        html: "This page lives in the project's repository, so every change is visible in its history. If the way Dundie handles data changes, this page will change with it.",
      },
    ],
  },
  {
    id: "contact",
    title: "Questions or concerns",
    blocks: [
      {
        type: "p",
        html: `Open an issue on <a href="${site.links.issues}">GitHub</a>. For something sensitive, use the contact details on the maintainer's GitHub profile.`,
      },
    ],
  },
];
