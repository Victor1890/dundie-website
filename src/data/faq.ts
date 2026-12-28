export interface FaqEntry {
  question: string;
  answer: string;
}

export const faq: FaqEntry[] = [
  {
    question: "What is Dundie?",
    answer:
      "Dundie is an open-source project for practicing spoken English. You talk with Eimy, an AI English teacher, in real time, and she fixes your mistakes as you go. It is not hosted yet, so you run it yourself from the GitHub repo. Grammar Lab and saved call history are not built yet.",
  },
  {
    question: "Can I try Dundie today?",
    answer:
      "Not as a hosted app. Dundie has no live version yet, only the open-source code on GitHub. If you have an NVIDIA GPU on Linux or an Apple silicon Mac, you can clone the repo and run Eimy on your own machine.",
  },
  {
    question: "Which model powers Eimy?",
    answer:
      "Eimy runs on NVIDIA’s PersonaPlex-7B-v1, a full-duplex speech-to-speech model built on the Moshi architecture. A React client in your browser talks to a Python relay, which connects to the model. You cannot pick another model or voice in the app: Eimy uses this one by default.",
  },
  {
    question: "How is this different from speech-to-text, an LLM and text-to-speech?",
    answer:
      "Cascaded apps wait for you to stop, then run three stages in sequence. A full-duplex model processes your audio and its own audio at the same time, which is how Eimy can say “uh-huh” while you talk and stop when you cut in.",
  },
  {
    question: "Can I really interrupt Eimy?",
    answer:
      "Yes. The model keeps listening while it speaks, so you can cut in mid-sentence and Eimy will yield and respond, the way a person would. Because Dundie is not hosted yet, you would try this on your own setup.",
  },
  {
    question: "What hardware do I need to run Eimy?",
    answer:
      "Linux with an NVIDIA GPU that has 6 GB of memory, or an Apple silicon Mac. Dundie’s model server runs a 4-bit version of PersonaPlex through CUDA or Metal. It kept up with live speech on an RTX 3060 Laptop and an M4 Pro, the two machines tested so far. Check the repo README for current requirements before you start.",
  },
  {
    question: "Where does my audio go?",
    answer:
      "Dundie has no server of its own, so there is nothing for your audio to be sent to. When you run it yourself, your microphone audio goes only to the relay and model server you set up, on machines you control. Details are on the Privacy page.",
  },
  {
    question: "Does Eimy teach languages other than English?",
    answer:
      "No. Eimy is an English teacher, and PersonaPlex answers English speech with English speech. NVIDIA does not list other languages for it.",
  },
  {
    question: "How were the latency numbers measured?",
    answer:
      "They are the time Dundie’s own model server takes to process 80 ms of audio, measured on an RTX 3060 Laptop and an M4 Pro. Under 80 ms keeps up with live speech. They do not include your network, and other hardware will give different numbers.",
  },
  {
    question: "What licenses apply?",
    answer:
      "Dundie is MIT licensed. PersonaPlex’s code is MIT and its weights are released by NVIDIA under its open model license. You also need to accept the model license on Hugging Face to download the weights. Read both before you ship anything.",
  },
];
