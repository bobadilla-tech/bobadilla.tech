<!--
Sanity fields
  title:        400 GitHub Repos, One Day: Archiving, Leaving Deno, and Making Every Library Release Itself
  slug:         cleaning-up-github-at-scale-deno-to-node
  description:  How we audited ~400 GitHub repos, archived the dead ones, ported 23 Deno libraries to Node, and put the keepers on auto-merge and trusted npm publishing, with the scripts, the numbers and every mistake we made along the way.
  category:     tutorial
  tags:         GitHub, npm, Deno, Node.js, GitHub Actions, Dependabot, Trusted Publishing, Automation, TypeScript
  readingTime:  18
  publishedAt:  2026-10-22
  language:     en
-->

# 400 GitHub Repos, One Day: Archiving, Leaving Deno, and Making Every Library Release Itself

My GitHub account had **395 repositories**. I had been archiving a few by hand for a while, and 128 were already
archived, but the other 267 were a mix of one-shot tutorials, empty repos, Deno experiments, a handful of npm
packages people actually install, and client work I should not touch.

I wanted three things:

1. A smaller account: archive or delete what is dead.
2. Out of Deno: I had stopped using it, so every Deno-first library had to come back to Node and npm.
3. Zero-touch maintenance for what is left, the setup from [my earlier post on reviving a TypeScript
   library](/blog/automated-npm-releases-github-actions), applied to dozens of repos instead of one.

This post is the full account of the day I did it with Claude Code as a pair: the audit, the scripts, the numbers
and the mistakes. Most of the useful lessons are in the mistakes, so I will not skip any.

By the end of the day the account had 371 repos with 210 archived. Twenty-three Deno libraries had become typed,
ESM-only Node packages that publish themselves with provenance, and a small site at
[ulti.js.org](https://ulti.js.org) listed them, ranked by what people really install.

## 1. Start with an audit, not a plan

Before deleting anything I wanted facts. The GitHub CLI can answer almost everything:

```sh
gh repo list UltiRequiem --limit 1000 --json name,isArchived,isFork,isPrivate,stargazerCount,pushedAt,primaryLanguage
```

The first gotcha: `gh` had three accounts logged in and the active one was a work account. A bulk script that
quietly runs as the wrong identity is how you delete the wrong thing, so every command in the tooling gets its token
explicitly:

```sh
export GH_TOKEN="$(gh auth token --user UltiRequiem)"
```

From there I enriched each repo with three more facts using the API: the **commit count** (the `Link` header of
`commits?per_page=1` has the last page number), the **files at the root** (`git/trees/HEAD`), and whether the
**npm package exists and how many downloads it gets** (`api.npmjs.org/downloads/point/last-month/<pkg>`). An empty
repo answers `409` on the commits endpoint, which makes them trivially easy to find.

What came out:

| Fact | Number |
|---|---|
| Repos on the account | 395 (128 already archived) |
| Active JS/TS (or no language) repos in scope | 177 (150 public, 27 private) |
| Empty repos | 17 |
| Single-commit repos | 9 |
| Deno-first repos (`deno.json`, `mod.ts`, `deps.ts`, no `package.json`) | 45 |
| npm packages found for my account | 46 |

The most important number was not on that list: **usage is tiny**. One package, `@ultirequiem/roman`, gets about
5,500 downloads a month. Everything else is under 400, most are under 50. That settled the priorities: rank by
downloads, then stars, then recency, and do not agonise over the long tail.

I wrote the groups into a generated `INVENTORY.md` (delete, archive, port, keep) and kept regenerating it all day,
because I kept archiving and deleting repos while the work went on. Each refresh printed what had changed, which
turned out to be a cheap progress bar.

## 2. The first mass action: merge the PR backlog

There were **197 open pull requests** across the account, 114 of them in public repos that were still alive.
Nearly all were Dependabot. I told the assistant to merge everything, even in repos headed for the archive,
because an archived repo with open PRs looks abandoned in the worst way.

The script was a small loop: for each repo, oldest PR first, try `gh pr merge --squash`, fall back to the other
merge methods, and for a conflicting Dependabot PR comment `@dependabot rebase` and retry later.

Two details cost me time:

- `gh pr view --json author` reports Dependabot as **`app/dependabot`**, not `dependabot[bot]`. My first
  "is this Dependabot?" check silently never matched, so the rebase comments were never posted.
- Merging one PR makes the lockfile in the next one conflict. Dependabot closes the superseded ones on its own after
  a rebase, so rounds with a wait in between converge by themselves.

About 100 PRs merged in the first wave. I deliberately did **not** touch the 59 PRs in private repos (client and
employer work) or the 24 in repos that were already archived, which GitHub will not let you merge anyway. That
boundary mattered all day: the tooling only ever operated on public, active repos.

## 3. Build a tool, not a pile of one-offs

I knew I would apply the same changes to dozens of repos, so after the audit I stopped typing commands and started
building one small Node script, `tools/ulti-gh.mjs`, with a `templates/` folder next to it. The rules I gave it:

- **Dry by default.** Every command prepares a commit in a local clone. Only `--push` opens a PR, and only
  `--merge` merges it.
- **Idempotent.** Running it twice produces "nothing to commit", never a second PR.
- **Verify before pushing.** Each repo is installed and linted, built and tested exactly like CI will, and a repo
  that fails stays local.
- **Report what it could not do.** Steps that cannot be automated are listed per repo, not hidden.

The commands grew through the day: `migrate` (pnpm plus CI plus Dependabot), `publish` (the release workflow),
`ruleset`, `port` (Deno to Node), `automerge`, and later `sweep`. A separate `polish` script handled coverage,
badges and READMEs.

There is one more rule I wish I had written down earlier: **the first run of a new command goes on one repo and I
read the diff.** Almost every bug below was caught that way, and the ones I missed were the ones I skipped it.

## 4. Move the keepers to pnpm and one shared CI job

The templates came straight from the library I had already fixed in the previous post: `ci.yaml`, `dependabot.yml`,
the auto-merge workflow. But the keepers did not agree on tooling. Fifteen repos used yarn, npm, bun and pnpm in every
combination. I decided to move all of them to **pnpm**, and the tool derives each repo's CI from its own scripts: if
there is a `lint`, `test`, `build` or `typecheck` script it runs, otherwise it does not.

The job is always named **`CI`**, because that is the string the ruleset will require:

```yaml
name: CI
on:
  push:
    branches: [main]
  pull_request:
permissions:
  contents: read
jobs:
  ci:
    name: CI
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: pnpm/action-setup@v6
      - uses: actions/setup-node@v7
        with:
          node-version: "24"
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm run lint
      - run: pnpm run build
```

### pnpm 12 fails installs that have unapproved build scripts

The first dry run failed on **eight of fifteen repos** with `ERR_PNPM_IGNORED_BUILDS` (esbuild, biome and nodemon
all have install scripts). The fix is `pnpm approve-builds --all`, which writes an `allowBuilds` map into
`pnpm-workspace.yaml`. The tool now runs it when it sees that error. Later Dependabot added a new package with a
build script (`bun`) to one repo and CI broke again until the approval was extended. That is the design working, but
you have to know it exists.

### Failing checks: do not ship a red CI, and do not hide it either

Several repos had checks that failed *before* I touched them: `xo` crashing on a plugin mismatch, `next lint`
removed in Next 16, a jest config that was never valid for an ESM package. The tool drops a failing step from the
generated CI and reports it as `droppedFromCI`, so the repo does not start life with a red check. Then I fixed
them one by one and added the steps back. One example:

- `quickgiflab`: `next lint` no longer exists, so lint became Biome (which the repo already had), the vendored
  `gif.worker.js` was excluded, and the build got dummy values for the two env vars it reads at build time.

### The review caught real mistakes

Before merging the 15 pnpm PRs I read every diff, which found three problems in my own output:

- `js-minifier` had `dist/` committed. After a fix attempt it also had **`node_modules/` committed**, because my own
  `.gitignore` edit appended `dist` to the last line without a newline (`node_modulesdist`).
- `quickgiflab` had a build-generated `next-env.d.ts` change in the diff.
- `calculetes` still deployed its Pages site with bun and no lockfile, while its page build script really does run
  `bun run build.ts`. pnpm should install, bun should only run the script.

## 5. Rulesets and auto-merge, and the "verify through the API" lesson again

The blog's earlier lesson was that a ruleset created with an empty required-checks list *looks* done in the UI. So
the `ruleset` command creates or updates the rule from a JSON template and then **reads it back and fails unless the
required check is `CI`**:

```js
const back = JSON.parse(gh("api", `repos/${full}/rulesets/${id}`).out);
const checks = back.rules.find((x) => x.type === "required_status_checks")
  ?.parameters.required_status_checks ?? [];
return { ok: checks.some((c) => c.context === "CI") };
```

It also refuses to run until the repo has a successful `CI` run, because GitHub only offers checks that have run.
Order of operations matters: merge the CI workflow, wait for green, then add the ruleset.

### Why every update type is auto-merged now

My first auto-merge workflow only enabled merging for patch and minor updates, as in the earlier post. Then a major
bump (`codeql-action` 1 to 2) sat open and I asked why. The honest answer: patch/minor was a safety rule invented
before the ruleset existed. With a ruleset requiring `CI`, **auto-merge already waits for the check**, so a major
that breaks the build simply never merges. The workflow became one line:

```yaml
- name: Enable auto-merge
  env:
    GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}
    PR_URL: ${{ github.event.pull_request.html_url }}
  run: gh pr merge --auto --squash "$PR_URL"
```

The corollary is the lesson of the day: **auto-merge without a ruleset is not auto-merge, it is merge-and-pray.**
`gh pr merge --auto` on a repo with no required checks has nothing to wait for. And I proved it the hard way: the
site repo's first PR failed its type check and merged anyway, because I had not added the ruleset yet.

## 6. Trusted publishing at scale, and everything that failed first

Releases come from one workflow, `publish.yml`, using npm trusted publishing (OIDC, no token). Configuring the
trusted publisher on npmjs.com is the one thing a script cannot do for you, so the loop was: I click through the
settings pages, the assistant dispatches the first release. These are the failures, in the order they happened.

### `404 Not Found - PUT` means "no trusted publisher matches"

When no trusted publisher matches the workflow, npm does not say so. It answers a publish with a **404**, which
looks like a missing package. Twice (`coc-manga-completion`, then `@ultirequiem/roman`) publishing returned that 404 even though the trusted
publisher was configured. For `roman` the entry in the npm UI read `ultirequiem/roman.js`, lower case, while
GitHub's repository is `UltiRequiem/roman.js`; re-entering it with the exact case fixed it, and re-entering
`coc-manga-completion` fixed the other one too. When you get this 404, check the exact spelling and case first.

### `E422: Error verifying sigstore provenance bundle`

This one was different: authentication worked, the provenance was signed, and npm rejected it. Provenance compares
`package.json`'s `repository.url` with the repository GitHub says built the package, **including case**. None of
the six packages I had configured had it in the right form: `"repository": "github:ultirequiem/..."` (a shorthand, in
lower case), `Ultirequiem`, a URL without `git+`, or nothing at all. The fix is exact and boring:

```json
"repository": { "type": "git", "url": "git+https://github.com/UltiRequiem/tixte-js.git" }
```

The `publish` command now enforces that field on every package.

### The release step failed because the tag already existed

`gh release create v1.0.1` returned 422 for repos whose old release workflow had already created that tag. The
step is now idempotent: check `gh release view "$TAG"` first and skip if it exists. And `npm version X` refuses when
the version in `package.json` is already `X` (legacy repos still had real versions in git), so the workflow passes
`--allow-same-version`.

### The failure that mattered: a build that exits 0 and ships nothing

`coc-zig` was published, with provenance, green checks and all. Its tarball had **no `lib/index.js`**. The build
script was:

```js
start(watch).catch((error) => { console.error(error); });
```

An esbuild upgrade (merged automatically by Dependabot, with CI green) removed the `watch` option, the build threw,
the script logged the error and exited with code 0, and CI happily published an empty package. Twice. I only noticed
because the local build printed an esbuild error while still exiting 0, and `npm pack` on the published version
confirmed it had no `lib/`.

Three fixes: the script rewritten for the new API with `process.exit(1)` on error, a `files` allowlist in
`package.json`, and a guard in **every** publish workflow that fails before `npm publish`:

```yaml
- name: Verify entry points exist
  run: >-
    node -e "const p=require('./package.json');
    const bin=typeof p.bin==='string'?[p.bin]:Object.values(p.bin??{});
    for(const f of [p.main,...bin].filter(Boolean))require('fs').accessSync(f)"
```

A green pipeline proves the pipeline ran. It does not prove the artifact works. The earlier post said to smoke-test
the built package once; this is the same lesson with a stronger shape.

## 7. The open question from the last post, answered

The previous post ended with an honest caveat: *a merge made by Dependabot auto-merge with the built-in token
might not trigger the publish workflow.* On the first library with the full setup I tested it. Dependabot rebased
a major bump, the new workflow enabled auto-merge, CI passed, `github-actions` merged it. And then **nothing**: no
`CI` run on `main`, no `Publish` run. Events caused by `GITHUB_TOKEN` do not start other workflows, and that includes
the merge commit.

A personal access token stored as a Dependabot secret would fix it, but I did not want to manage a secret across 35
repos. The secret-free fix is to let the publish workflow also run on a **schedule** and release whatever `main`
has that the latest release does not cover:

```yaml
on:
  push:
    branches: [main]
  schedule:
    - cron: "17 6 * * *"
  workflow_dispatch:
    inputs:
      bump:
        type: choice
        options: [auto, patch, minor, major]
        default: auto

jobs:
  check:
    runs-on: ubuntu-latest
    outputs:
      release: ${{ steps.decide.outputs.release }}
    steps:
      - id: decide
        env:
          GH_TOKEN: ${{ github.token }}
        run: |
          MSG=$(gh api "repos/$GITHUB_REPOSITORY/commits/$GITHUB_SHA" --jq .commit.message)
          if [[ "${{ github.event_name }}" == "workflow_dispatch" ]]; then
            echo "release=true" >> "$GITHUB_OUTPUT"
          elif [[ "$MSG" == *"[skip release]"* ]]; then
            echo "release=false" >> "$GITHUB_OUTPUT"
          elif [[ "${{ github.event_name }}" == "schedule" ]]; then
            LAST=$(gh release view --json targetCommitish --jq .targetCommitish 2>/dev/null || echo none)
            [[ "$LAST" == "$GITHUB_SHA" ]] && echo "release=false" >> "$GITHUB_OUTPUT" \
                                           || echo "release=true"  >> "$GITHUB_OUTPUT"
          else
            echo "release=true" >> "$GITHUB_OUTPUT"
          fi
  publish:
    needs: check
    if: needs.check.outputs.release == 'true'
    # ... install, lint, test, version, build, verify entry points, npm publish
```

Three details made it work: the commit message is read from the API (a scheduled run has no `head_commit`), a
`bump` input lets a human force a major from the Actions tab, and releases get created with `--target "$GITHUB_SHA"`
so the next scheduled run can compare commits. Dependabot merges now reach npm within a day, in batches, which I
prefer to a patch version per merge anyway.

## 8. Porting 23 Deno libraries to Node

Forty-five repos had no `package.json` but a `deno.json`, a `mod.ts` and tests with `Deno.test`. Most of them were
already on npm, built years ago with `dnt`, with stale versions and no Node-native source. Porting them by hand
would have taken days, but the shape was regular, so I built a codemod as a `port` command instead.

For each repo it:

1. sorts root files: `mod.ts` becomes `src/index.ts`, tests become `src/*.test.ts`, examples go to `examples/`,
   generated files and Deno-only files are deleted;
2. rewrites `./x.ts` imports to NodeNext `./x.js`;
3. converts tests from Deno to **Vitest**: `assertEquals(a, b)` becomes `expect(a).toEqual(b)`,
   `Deno.test("x", async (t) => { await t.step(...) })` becomes `describe`/`it`;
4. maps `https://deno.land/x/...` imports to the npm packages I already published (`@ultirequiem/random-item`),
   and `std/encoding/yaml` to the `yaml` package;
5. writes `package.json`, `tsconfig.json` (NodeNext), ESLint, Prettier and Vitest configs, installs, and runs
   lint, build and tests;
6. adds the CI, Dependabot, auto-merge and publish workflows.

Anything it cannot convert shows up as a to-do and the repo stays local. The first dry run over about 25 libraries
produced roughly a dozen clean ports; the rest were small, specific problems:

| Problem | Fix |
|---|---|
| Sibling modules imported by URL | mapped to the npm package; `pnpm add` each, tolerant of ones that do not exist |
| A helper type from a Deno-only utils package | inlined (`ItemOf<typeof x>` is `(typeof x)[number]`) |
| `Deno.build.os`, `Deno.env`, `Deno.spawn` | rewritten with `process` and `node:child_process` |
| A module from a deleted repo (`parse_datelike`) | inlined as a 20-line function |
| Tests that really slept for 5 seconds | rewritten with Vitest fake timers |
| `new Date("2000")` depends on the machine's timezone | the year is now read in UTC |
| Deno-only CLI wrappers (cliffy) | dropped: they were never shipped to npm; `roman` keeps a Node one |

Hand-written fixes live in `tools/overrides/<repo>/` (replacement files, literal text edits, dependency skips), so
every port stays reproducible: re-running the tool from scratch gives the same result.

### The bugs in my codemod

- **Wrong package names.** The tool took the `name:` from each repo's old `scripts/node.ts`, which holds the *short*
  name. Many of the first fourteen merged ports had names like `is-number` (someone else's package), `rnd` and
  `count-n-words`. Nothing had published (every merge carried `[skip release]`), but it was one click away from
  being a mess. The fix was a map built from the npm registry (repo to the package that points at it), used by
  both the port and a later repair pass.
- **A lazy regex that ate tests.** The `Deno.test(...)` title pattern was `["'`][^]*?["'`]`, which can run across
  several tests until it finds a later `async (t) =>`. Tests went missing. String literals need a proper pattern.
- **`async` silently dropped** from `Deno.test("x", async () => ...)`, so `await` ended up in a non-async function.
- **A README rewriter that damaged the head of the file.** More on that below.

### ESM-only is a breaking change, so the first release is a major

The old npm builds shipped CJS and ESM. The ports are ESM-only on Node 20 and later. That is a semver-major change,
so each package's first release was triggered by hand from the Actions tab with `bump: major`. The result: `roman`
2.0.1, `camelcase` 3.0.0, `xkcd` 3.0.0, `y2j` 3.0.1, `jason-formatter` 3.0.1 and so on.

## 9. A modern library setup: coverage, badges, and a README people can read

The ports are only worth doing if the result is nicer than the original, so a second script, `polish`, added:

- **Vitest coverage with Codecov uploads over GitHub OIDC**, so there is no token secret. The CI step is three lines:

  ```yaml
  permissions:
    id-token: write
  # ...
  - uses: codecov/codecov-action@v5
    with:
      use_oidc: true
      files: coverage/lcov.info
      fail_ci_if_error: false
  ```

  I checked the upload in the logs of a real run: "upload queued for processing".
- **npm version and downloads, CI and Codecov badges.**
- **`tsdoc.json`** so `@module` stops producing a lint warning.
- **One usage story.** The old READMEs had separate Deno, Node and Browser sections with Script Tag, SkyPack and
  JSDelivr snippets. I only support ESM now, so each README says one thing: *"ESM only, types included: the same
  import works in Node.js, Bun and browsers,"* then one code block.
- **Every Deno reference deleted**, including "Documentation: Is hosted on Deno Doc" sections, `deno install`
  CLI blocks and `deno.land` imports in JSDoc examples, using a section-aware stripper that removes a heading once
  nothing is left under it.

### The README bug I only saw in someone else's screen

When I moved the badges below a one-line description, my rule was "if the first line is short, treat it as the
description". For paragraphs that wrap over several lines, that split the sentence in half with badges in the
middle. Seven READMEs were damaged and merged. I found them by printing the head of every README after the rollout,
and repaired them with a version that joins fragments split across badges before deciding what the description
is. **After a mass edit, look at the output of the whole batch, not only the one you tested.**

### npm's package list shows `description`, not your README

You see the package tab on npmjs.com: the list shows each package's `description` field, and falls back to the
first text of the README when it is empty, which showed raw badge markdown. Several descriptions were missing, and
a few were just wrong (`sum` said "text summarization utility", `random-number` said "Random string generator").
I wrote one clean line for every package, applied it to `package.json`, and let the next release carry it to npm.

## 10. Consolidating and archiving

Not everything deserved a port. The decisions, made with the audit data in front of me:

- `leap_year_utils` had one function (`leapYearsInRange`). It moved into `leap-year`, with tests and README
  examples, and the old repo was archived.
- `deno-clear`, `eloquent-javascript`, `leap-year-api` and `which-anime` were archived after checking they had no
  open PRs.
- `sum-digits`, `is_installed` and `timezones` were ported after small fixes.
- A package that wraps a service that no longer exists (`ranmess`, built on `api.quotable.io`) was left alone
  until I decide, and the Deno web apps are a separate decision. A port is only worth it for something people use.

A brand-new package cannot be created through OIDC (publishing a name that does not exist yet returns 404), so
`count-words`, `sum-digits` and `is-installed` were published once by hand from a clean clone. That step needs a
browser 2FA approval, so it is the one part an assistant cannot do. npm also adds a `0.0.0-stage` placeholder
version when you configure a trusted publisher for a package that does not exist yet, which showed up as the
"latest version" until the first real release replaced it.

## 11. A portfolio that updates itself

The account's own site, `ulti.js.org`, was still a Deno script and a Jekyll page. I replaced it with a small Astro
site whose data comes from the same sources everything else uses:

- A build-time script lists my **public, non-archived repos with the `showcase` topic**, reads each `package.json`,
  asks npm for the latest version and the last 30 days of downloads, and writes `catalog.json`.
- The site rebuilds on every push and once a day, so a new release or a download spike appears without a commit.
- Adding a repo to the page is one command: `gh repo edit <repo> --add-topic showcase`.

### The first version was bad, and it also had a real bug

My first design had install commands and code samples on every card. I looked at the live page and my verdict was
that the UI kind of sucked, that the install commands and examples did not belong there, and, more importantly,
that `roman` was missing, the package with 5,500 downloads a month.

`roman` was missing because of a bug, not a design choice. npm's downloads API **rate-limits CI runners** (I saw
`429`s), and my script treated a failed lookup as "zero downloads". The live build showed 519 downloads in total
instead of 6,859, and `roman` sank in the ranking. The fixes:

```js
async function publicJson(url, tries = 7) {
  for (let attempt = 0; attempt < tries; attempt++) {
    const res = await fetch(url, { headers: UA });
    if (res.ok) return res.json();
    if (res.status === 404) throw Object.assign(new Error("404"), { notFound: true });
    await sleep(Math.min(600 * 2 ** attempt, 15000));
  }
  throw new Error(`gave up on ${url}`);
}
```

plus a fallback to the numbers from the previous deploy (the catalog is also served as `/catalog.json`) and a
guard that **refuses to publish a refresh whose download total drops by more than half**. A brand-new package
with no stats yet (404) counts as zero instead of being skipped.

The redesign leans on the real data: a hero chart of combined daily downloads, a "most installed" leaderboard with
a bar and a 30-day sparkline per package, and compact cards for the rest. No install commands, no examples.

Then the copy got edited, twice: the site is *only* about my open source JavaScript packages (apps are never
listed), the headline numbers say what they count ("npm installs of these packages", "GitHub stars across them"),
and the followers count is gone because it says nothing about the libraries. I also caught my own ranking bug: the
leaderboard sorted by `downloads + 25 per star`, so a 14-download package with many stars sat above one with 17
downloads. A "most installed" list should sort by installs.

One safety note from reviewing my own script: the first version sent GitHub's `Authorization` header to **all**
requests, including npm's. It never shipped with a token, but only because I ran it anonymously. GitHub tokens go to
GitHub, nothing else.

## 12. Two more traps, both in the auto-merge

Late in the day Dependabot opened a PR to bump `actions/upload-pages-artifact`, and the auto-merge job failed:

```
GraphQL: refusing to allow a GitHub App to create or update workflow
`.github/workflows/ci.yaml` without `workflows` permission (mergePullRequest)
```

**Any PR that edits a workflow file cannot be merged with the built-in token**, and Dependabot's action bumps
always do. Every repo with my workflow was exposed. The fix has two parts: the auto-merge step now detects those PRs
and exits with a notice instead of failing, and a `sweep` command re-authors the same change as a normal PR, waits
for CI, merges it and closes the original.

The same PR had *no* `CI` check at all, which was the second trap: its run had been **cancelled**. My site workflow
had `concurrency` with `cancel-in-progress: true` at the top level, so the deploy after the previous merge cancelled
the PR's required check, and a cancelled required check blocks the merge. Concurrency belongs on the deploy job
only. A required check must never share a cancelling group with anything.

## What I would do on day one next time

1. **Audit first, with the API, as a specific user.** Never rely on the active `gh` account.
2. **Read the first run's diff** and open the published tarball. Verify the artifact, not the pipeline.
3. **Write the ruleset before you enable auto-merge,** and read it back through the API.
4. **Make every bulk edit reproducible:** templates plus per-repo overrides in git, so a mistake means re-running,
   not repairing 20 repos by hand.
5. **Look at the whole batch after a mass change.** My worst README damage was in the repos I did not preview.
6. **Treat "unproven" as a to-do.** Testing the GITHUB_TOKEN question took ten minutes and changed the design.

## The numbers

| | Start | End of the day |
|---|---|---|
| Repos on the account | 395 | 371 |
| Archived | 128 | 210 |
| Deno-first libraries | 45 | 14 left (the rest were ported, archived or merged into another package) |
| Libraries ported to Node | 0 | 23 |
| Repos with auto-merge and a required-`CI` ruleset | 1 | 35 |
| Packages released through trusted publishing | 0 | about 30 (three first versions were published by hand) |
| Open PRs in public active repos | 114 | 0 |
| npm downloads shown on the site | | 6,859 a month, led by `roman` at 5,549 |

Still open: the 27 private repos and their pull requests (deliberately untouched), a few Deno apps I have not
decided about, a package whose upstream service is gone, and a couple of `npm deprecate` commands that only I can
run because they need my login.

The code for the tooling is small and boring on purpose. If you maintain more than a handful of repos, the part
worth stealing is not the scripts, it is the order: audit, archive, template, verify the artifact, then automate the
merge.
