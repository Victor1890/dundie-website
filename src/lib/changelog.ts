import { site } from "@/data/site";

export interface ReleaseItem {
  /** Text split on backticks: odd entries are code. */
  parts: string[];
  prs: number[];
}

export interface ReleaseGroup {
  title: string;
  items: ReleaseItem[];
}

export interface Release {
  tag: string;
  version: string;
  date: { iso: string; long: string; short: string };
  headline: string;
  groups: ReleaseGroup[];
}

export interface Changelog {
  unreleased: ReleaseGroup[];
  releases: Release[];
}

export function formatDate(iso: string): Release["date"] {
  const format = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("en-US", { timeZone: "UTC", ...options }).format(new Date(iso));
  return { iso, long: format({ dateStyle: "long" }), short: format({ month: "short", day: "numeric" }) };
}

const PR_LINKS = /\s*\(((?:\[#\d+\]\([^)]*\)(?:,\s*)?)+)\)$/;

// Reads the Keep a Changelog shape and nothing else: an unknown line stops the build, so no change is lost quietly.
// shortcut: backticks are the only inline markdown; use a markdown parser if the file needs links or bold.
export function parseChangelog(markdown: string): Changelog {
  const unreleased: ReleaseGroup[] = [];
  const releases: Release[] = [];
  let groups: ReleaseGroup[] | undefined;
  let release: Release | undefined;

  for (const [index, line] of markdown
    .split("\n")
    .map((l) => l.trim())
    .entries()) {
    const unknown = () => new Error(`CHANGELOG.md line ${index + 1} not understood: ${line}`);

    const version = line.match(/^## (\d+\.\d+\.\d+) - (\d{4}-\d\d-\d\d)$/);
    if (version) {
      release = {
        version: version[1]!,
        tag: `v${version[1]}`,
        date: formatDate(version[2]!),
        headline: "",
        groups: [],
      };
      releases.push(release);
      groups = release.groups;
      continue;
    }

    if (line === "## Unreleased") {
      release = undefined;
      groups = unreleased;
      continue;
    }

    if (line.startsWith("## ")) throw unknown();

    // The preamble, blank lines and link definitions carry no changes.
    if (!groups || !line || /^\[[^\]]+\]: http/.test(line)) continue;

    if (line.startsWith("### ")) {
      groups.push({ title: line.slice(4), items: [] });
      continue;
    }

    if (line.startsWith("- ") && groups.length) {
      const refs = line.match(PR_LINKS);
      const text = line.slice(2, refs ? refs.index : undefined);

      if (text.includes("](")) throw unknown();

      const prs = [...(refs?.[1]!.matchAll(/\[#(\d+)\]/g) ?? [])].map((m) => Number(m[1]));

      groups.at(-1)!.items.push({ parts: text.split("`"), prs });
      continue;
    }

    if (release && !groups.length && !release.headline && !/^[-*+]|\]\(/.test(line)) {
      release.headline = line;
      continue;
    }

    throw unknown();
  }

  if (!releases.length) throw new Error("CHANGELOG.md has no versions");
  const empty = releases.find((r) => !r.groups.some((g) => g.items.length));
  if (empty) throw new Error(`CHANGELOG.md: ${empty.version} lists no changes`);
  return { unreleased: unreleased.filter((g) => g.items.length), releases };
}

async function load(): Promise<Changelog> {
  const url = `${site.links.github.replace("github.com", "raw.githubusercontent.com")}/main/CHANGELOG.md`;
  const res = await fetch(url, { signal: AbortSignal.timeout(10_000) });
  // Fail the build rather than publish an empty changelog.
  if (!res.ok) throw new Error(`GitHub ${res.status} on ${url}`);
  return parseChangelog(await res.text());
}

let cache: Promise<Changelog> | undefined;
/** One fetch per build or dev server. A failure is not cached. */
export const getChangelog = () =>
  (cache ??= load().catch((error) => {
    cache = undefined;
    throw error;
  }));
