import type { IconName } from "./icons";
import { site } from "./site";

export const announcement = {
  text: "Dundie isn't hosted yet. Clone the repo and run Emma on your own GPU.",
  cta: { label: "View the repo", href: site.links.github },
};

export const hero = {
  title: "Stop studying English.",
  accent: "Start speaking it.",
  intro:
    "Have a real conversation with Emma, your AI English teacher. She listens, replies instantly, and gently fixes your mistakes as you talk.",
  primary: { label: "See how it works", href: "/#how" },
  secondary: { label: "View on GitHub", href: site.links.github },
};

/* One system: timeline diagram. Positions are percentages of the track. */
export type BarKind = "you" | "stage" | "emma" | "backchannel";
export interface Bar {
  label: string;
  left: number;
  width: number;
  kind: BarKind;
}

export const system = {
  title: "Built as one system",
  accent: "not three stages.",
  lead: "Most voice apps chain speech recognition, a language model and text-to-speech, and wait for you to stop talking before they start. Emma runs on a single full-duplex speech model, so she listens and speaks at the same time.",
  cascaded: {
    label: "Cascaded",
    note: "Emma can't start until every stage has finished.",
    bars: [
      { label: "You speak", left: 0, width: 34, kind: "you" },
      { label: "ASR", left: 35, width: 9, kind: "stage" },
      { label: "LLM", left: 45, width: 20, kind: "stage" },
      { label: "TTS", left: 66, width: 12, kind: "stage" },
      { label: "Emma speaks", left: 79, width: 21, kind: "emma" },
    ] satisfies Bar[],
  },
  duplex: {
    label: "Full duplex",
    note: "Both audio streams run at once, so a backchannel or an interruption is just part of the conversation.",
    you: [
      { label: "You speak", left: 0, width: 32, kind: "you" },
      { label: "You cut in", left: 58, width: 20, kind: "you" },
    ] satisfies Bar[],
    emma: [
      { label: "uh-huh", left: 14, width: 9, kind: "backchannel" },
      { label: "Emma speaks", left: 34, width: 25, kind: "emma" },
      { label: "Emma replies", left: 79, width: 21, kind: "emma" },
    ] satisfies Bar[],
    interruptAt: 58,
  },
};

/* Live transcript. `fix` marks a corrected word, `err` a mistake. */
export interface Word {
  t: string;
  fix?: boolean;
  err?: boolean;
}

export const transcript = {
  title: "A conversation,",
  accent: "not a lesson.",
  lead: "Emma keeps the call moving and tucks the correction into her reply, so you never lose your train of thought.",
  agent: { name: "Emma", role: "English teacher · Live call", time: "02:14" },
  learner: [
    { t: "Yesterday" },
    { t: "I" },
    { t: "go", err: true },
    { t: "to" },
    { t: "the" },
    { t: "market" },
    { t: "and" },
    { t: "buy", err: true },
    { t: "many" },
    { t: "fruits." },
  ] satisfies Word[],
  emma: [
    { t: "Nice!" },
    { t: "Yesterday" },
    { t: "you" },
    { t: "went", fix: true },
    { t: "to" },
    { t: "the" },
    { t: "market" },
    { t: "and" },
    { t: "bought", fix: true },
    { t: "many" },
    { t: "fruits." },
    { t: "Which" },
    { t: "one" },
    { t: "was" },
    { t: "your" },
    { t: "favorite?" },
  ] satisfies Word[],
  chips: [
    { from: "go", to: "went" },
    { from: "buy", to: "bought" },
  ],
};

export interface IconCard {
  icon: IconName;
  title: string;
  text: string;
}

export const steps = {
  title: "Three steps",
  accent: "to speaking.",
  lead: "No lesson plan, no script. Just talk and Emma follows.",
  items: [
    {
      icon: "call",
      title: "Open a call",
      text: "One step and Emma picks up right away. Allow your microphone and you're in.",
    },
    {
      icon: "mic",
      title: "Just talk, interrupt anytime",
      text: "Talk about your day, a job interview, anything. Cut in mid-sentence, the way you would with a real person.",
    },
    {
      icon: "doc",
      title: "Get corrections and a saved transcript",
      text: "Emma fixes mistakes as you go, right inside the conversation. Saved transcripts are coming later.",
    },
  ] satisfies IconCard[],
};

export const model = {
  title: "PersonaPlex 7B",
  accent: "The model behind Emma.",
  lead: "Open weights from NVIDIA, built on the Moshi architecture. One 7B-parameter transformer models your audio and Emma's audio at the same time, with no hand-off between recognition, reasoning and speech.",
  paper: { label: "Read the paper", href: site.links.paper },
  prompts: {
    title: "Steered by two prompts",
    text: "A text prompt sets Emma's role. An audio sample sets her voice. The model follows both while it listens, and Dundie sets both for you.",
    role: { label: "Role prompt", sample: "You are Emma, a patient English teacher. Keep it conversational." },
    voice: {
      label: "Voice prompt",
      /** Bar heights in px; `true` bars use the accent colour. */
      bars: [
        [18, false],
        [34, false],
        [52, true],
        [28, false],
        [44, true],
        [60, true],
        [36, false],
        [22, false],
        [40, true],
        [16, false],
        [30, false],
        [12, false],
      ] as [number, boolean][],
    },
    duplex: { label: "Full duplex" },
  },
  benchmark: {
    title: "Benchmark results",
    text: "The numbers behind a conversation that doesn't miss a beat.",
    rows: [
      { label: "Backchannel latency", value: "0.170s" },
      { label: "Interruption latency", value: "0.240s" },
      { label: "Smooth turn-taking", value: "0.95" },
    ],
    source:
      "Full-Duplex-Bench, released PersonaPlex-7B-v1 checkpoint, as reported by NVIDIA (arXiv 2602.06053). Model results, not measurements of Dundie.",
  },
};

export const features = {
  title: "Everything it takes",
  accent: "to stop freezing.",
  lead: "Four things that make speaking practice feel like talking, not testing.",
  items: [
    {
      icon: "wave",
      title: "Real conversation, no waiting",
      text: "Emma answers the moment you pause. The line is full-duplex, so you can interrupt her mid-sentence, just like you would with a real person.",
      tag: "full duplex · listens while speaking",
    },
    {
      icon: "chat",
      title: "Corrections that don't break the flow",
      text: "Mistakes are fixed gently inside Emma's reply, never as a red-pen interruption. You keep talking and the lesson rides along.",
      tag: "in-reply fixes · shown as chips",
    },
    {
      icon: "flask",
      title: "Grammar Lab",
      text: "Deeper grammar and vocabulary insights from your own sentences are planned, so you can see why something was off. Not available yet.",
      tag: "coming soon",
    },
    {
      icon: "clock",
      title: "Your history, saved",
      text: "Saving your calls as transcripts you can reread is planned. Saved history is not available yet.",
      tag: "coming soon",
    },
  ] satisfies (IconCard & { tag: string })[],
};

export const selfHost = {
  title: "Run Dundie",
  accent: "on your own GPU.",
  lead: "Point the client at your own PersonaPlex server and Emma runs on hardware you control.",
  items: [
    {
      title: "One command",
      text: "Clone the repo, point it at a PersonaPlex model server, and open the client in your browser.",
    },
    {
      title: "Your GPU, your data",
      text: "Run the 7B model on your own GPU. Audio goes to machines you control, and nothing has to leave your network.",
    },
    {
      title: "Open from top to bottom",
      text: "Client, relay and model are open. Read it, fork it, change Emma’s role prompt, and ship your own teacher.",
    },
  ],
  card: {
    title: "Model",
    note: "Emma always runs on this model. There is nothing to choose.",
    model: "PersonaPlex-7B-v1",
    footnote: "No prompts to write. Emma is already set up as your English teacher.",
  },
};

export const roles = {
  title: "Emma's teaching prompt",
  accent: "is plain text, set in code.",
  lead: "In the app, Emma always runs one fixed English-teacher prompt. Learners don't write or change it. If you self-host Dundie, you can edit it in the code. Pick an example to see how a developer might tune her.",
  tabsLabel: "Example teacher prompts for developers",
  panelLabel: "Example prompt, set in code",
  items: [
    {
      label: "Everyday chat",
      text: "Relaxed small talk about food, weekends and work. Short sentences, lots of follow-up questions.",
      prompt:
        "You are Emma, a friendly English teacher. Chat about daily life, keep your sentences short, and ask a follow-up question after every answer.",
    },
    {
      label: "Interview practice",
      text: "Emma coaches you through the answers you freeze on, one question at a time.",
      prompt:
        "You are Emma, an English teacher. Help the learner practice answering job interview questions in English. Ask one question at a time, wait for the full answer, then give gentle feedback.",
    },
    {
      label: "Travel English",
      text: "Emma teaches the phrases for checking in, ordering and asking for directions.",
      prompt:
        "You are Emma, an English teacher. Help the learner practice English for travel: checking in, ordering food and asking for directions. Teach useful phrases and correct gently.",
    },
    {
      label: "Work English",
      text: "Practice giving updates and disagreeing politely, out loud, with Emma coaching.",
      prompt:
        "You are Emma, an English teacher. Help the learner practice work English: giving a short update and disagreeing politely. Ask follow-up questions and suggest clearer wording.",
    },
    {
      label: "Listening",
      text: "No face to read, just voices. A good way to train listening speed.",
      prompt:
        "You are Emma, an English teacher. Speak at a natural pace, check the learner understood, and repeat or rephrase when they ask.",
    },
  ],
};

export const openSource = {
  title: "Built in the open",
  accent: "for learners and developers.",
  lead: "A React client runs in your browser, a Python relay connects the call, and the PersonaPlex voice model does the talking. Self-host the whole stack on your own GPU.",
  cta: { label: "View on GitHub", href: site.links.github },
  tags: [
    "MIT License",
    "React browser client",
    "Python relay",
    "PersonaPlex voice model",
    "Self-hostable on your GPU",
    "Audio stays on your servers",
  ],
  terminal: {
    title: "terminal",
    command: "git clone github.com/Victor1890/dundie",
    comment: "# MIT licensed · bring your own GPU",
  },
};

export const faqSection = { title: "Frequently", accent: " asked questions" };

export const finalCta = {
  title: "Run Emma on your own",
  accent: "machine.",
  cta: { label: "View on GitHub", href: site.links.github },
  note: "Open source · MIT License",
};
