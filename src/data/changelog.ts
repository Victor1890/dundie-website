export const changelogIntro = {
  title: "Changelogs",
  accent: "what changed, and when.",
  lead: "Every version of Dundie, newest first. The numbers next to a change, like #189, open its pull request on GitHub, so you can read the code behind it.",
};

export const update = {
  title: "Get the latest",
  accent: "on your machine.",
  lead: "Already have Dundie? Run these from the project folder. They need Docker. The README has the full setup.",
  machines: [
    {
      id: "linux",
      label: "Linux, NVIDIA",
      steps: [{ title: "Update and start Dundie", code: "git pull\ndocker compose up --build" }],
    },
    {
      id: "mac",
      label: "Apple Silicon",
      steps: [
        {
          title: "Terminal 1: update and start the model server",
          code: "git pull\nserver-duplex/scripts/setup.sh\nserver-duplex/scripts/start.sh",
        },
        { title: "Terminal 2: start the rest", code: "docker compose -f compose.mac.yaml up --build" },
      ],
    },
  ],
};
