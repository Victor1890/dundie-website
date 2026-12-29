import { expect, it } from "vitest";
import { parseChangelog } from "../src/lib/changelog";

const pr = (n: number) => `[#${n}](https://github.com/o/r/pull/${n})`;

it("reads versions, headlines, groups, code and pull requests", () => {
  const { unreleased, releases } = parseChangelog(
    [
      "# Changelog",
      "Intro with a [link](https://x.y).",
      "## Unreleased",
      "## 0.2.0 - 2026-07-24\r",
      "",
      "A calmer call.",
      "### Changed",
      "- Set up with `uv sync` (the new way)",
      `- Unused code (${pr(1)}, ${pr(2)})`,
      "## 0.1.0 - 2026-07-08",
      "### Added",
      "- First",
      "[0.1.0]: https://github.com/o/r/releases/tag/v0.1.0",
    ].join("\n"),
  );
  expect(unreleased).toEqual([]);
  expect(releases.map((r) => [r.version, r.tag, r.headline])).toEqual([
    ["0.2.0", "v0.2.0", "A calmer call."],
    ["0.1.0", "v0.1.0", ""],
  ]);
  expect(releases[0]!.date).toEqual({ iso: "2026-07-24", long: "July 24, 2026", short: "Jul 24" });
  expect(releases[0]!.groups[0]!.items).toEqual([
    { parts: ["Set up with ", "uv sync", " (the new way)"], prs: [] },
    { parts: ["Unused code"], prs: [1, 2] },
  ]);
});

it.each([
  ["generated release notes", "## What's Changed"],
  ["a star bullet", "### Added\n* lost"],
  ["a wrapped line", "### Added\n- a long\n  item"],
  ["a bullet with no group", "- lost"],
  ["a link inside an item", "### Added\n- See [docs](https://x.y) first"],
  ["a version with no changes", ""],
])("stops the build on %s", (_, body) => {
  expect(() => parseChangelog(`## 0.1.0 - 2026-07-08\n${body}`)).toThrow("CHANGELOG.md");
});
