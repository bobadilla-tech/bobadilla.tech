<!--
Sanity fields
  title:        Zero-Touch npm Releases: Reviving an Abandoned TypeScript Library
  slug:         automated-npm-releases-github-actions
  description:  How we took a neglected npm package and made it release itself on every merge, with Dependabot auto-merge, npm trusted publishing (OIDC), and GitHub Pages docs. Real workflows and the mistakes we hit.
  category:     tutorial
  tags:         npm, GitHub Actions, TypeScript, Dependabot, CI/CD, DevOps, Trusted Publishing
  readingTime:  12
  publishedAt:  2026-10-22
  language:     en
-->

# Zero-Touch npm Releases: Reviving an Abandoned TypeScript Library

Some time ago I wrote [`@ultirequiem/tixte`](https://github.com/UltiRequiem/tixte-js),
a small typed client for the Tixte file-hosting API, for a hackathon. Then I
left it alone. Its last publish was seven months old, Dependabot had opened a
pile of pull requests, and nobody (me) was merging them.

This post is about the afternoon we spent turning that neglected package into
one that **maintains and releases itself**:

- Every Dependabot patch and minor update merges on its own once CI passes.
- Every merge to `main` publishes a new version to npm and creates a GitHub
  Release. No tokens, no manual `npm version`, no release checklist.
- Documentation deploys to GitHub Pages on every push.

I did it with Claude Code as a pair, and I'll be honest about the mistakes
along the way, because they are the useful part. Every workflow below is the
real one running in the repo.

## 1. Start with a baseline

Before changing anything, check that what you have works:

```sh
pnpm install
pnpm lint     # ESLint + Prettier
pnpm test     # Vitest: 11 tests
pnpm build    # tsc
```

All green. That matters: when you later bump every dependency at once, a green
baseline tells you which changes broke things.

## 2. Merge the Dependabot backlog

Two Dependabot PRs were open. Both had passing CI, so we merged them. (A
failing Netlify preview showed up on every PR. It was unrelated to the code,
which is one reason the docs ended up moving, see section 8.)

Then we bumped everything else:

```sh
pnpm up --latest
```

This is where the first real lesson showed up. `typescript@7` had just been
released, and the build was fine, but ESLint crashed:

```
typescript-eslint does not support TS 7.0.
```

Neither `typescript-eslint` nor `typedoc` supported it yet. The fix was to hold
TypeScript on the latest 6.x and bump everything else:

```sh
pnpm add -D typescript@^6
```

**Takeaway:** "bump everything to latest" is a good default, but your toolchain
decides the ceiling. Check lint, test and build after the bump, not before.

## 3. Fix the bug the tests couldn't see

While reading the source, one thing looked off. The package is
`"type": "module"`, and `src/index.ts` did:

```ts
export * from "./client";
```

With `moduleResolution: "bundler"`, TypeScript is happy with that. But Node's
ESM loader requires file extensions, so the compiled `lib/index.js` could not
be imported at all:

```sh
node -e 'import("./lib/index.js")'
# ERR_MODULE_NOT_FOUND
```

The published package was **unusable in Node**, and 11 passing tests never
noticed, because Vitest resolves TypeScript sources, not the compiled output.
The fix:

```jsonc
// tsconfig.json
{ "compilerOptions": { "module": "NodeNext", "moduleResolution": "NodeNext" } }
```

and `.js` extensions on relative imports (`from "./client.js"`). We then
verified with the same one-liner that the built package loads.

While there, we fixed some smaller things:

- A `TixteApiError` class carrying `status`, `statusText` and the parsed API
  error body, instead of a bare `Error("HTTP 401: Unauthorized")`.
- `uploadFile` no longer mutates the options object the caller passed in.
- `uploadFile` accepts `Uint8Array`, `ArrayBuffer` or `Blob`.
- File ids are `encodeURIComponent`-ed, and query strings use `URLSearchParams`.
- Response types used one-element tuples (`[ { ... } ]`) where arrays were
  meant.

Each got a test, going from 11 to 15. The most valuable check, though, was the
smoke test above. **Consider adding it to CI** (import the built output once)
so this class of bug can't come back.

## 4. Dependabot config and auto-merge

Dependabot only updates what you tell it to. `.github/dependabot.yml`:

```yaml
version: 2
updates:
  - package-ecosystem: npm
    directory: /
    schedule:
      interval: weekly
    commit-message:
      prefix: ":arrow_up:"
  - package-ecosystem: github-actions
    directory: /
    schedule:
      interval: weekly
    commit-message:
      prefix: ":arrow_up:"
```

Including `github-actions` matters: your workflows are dependencies too.

Then the auto-merge workflow, which only touches patch and minor bumps:

```yaml
name: Dependabot Auto Merge

on:
  pull_request:
    types: [opened, reopened, synchronize]

permissions:
  contents: write
  pull-requests: write

jobs:
  dependabot-auto-merge:
    runs-on: ubuntu-latest
    if: github.event.pull_request.user.login == 'dependabot[bot]'
    steps:
      - id: metadata
        uses: dependabot/fetch-metadata@v3
        with:
          github-token: ${{ secrets.GITHUB_TOKEN }}

      - if: >-
          steps.metadata.outputs.update-type == 'version-update:semver-patch' ||
          steps.metadata.outputs.update-type == 'version-update:semver-minor'
        env:
          GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}
          PR_URL: ${{ github.event.pull_request.html_url }}
        run: gh pr merge --auto --squash "$PR_URL"
```

Major bumps are deliberately left for a human. `gh pr merge --auto` doesn't
merge immediately; it tells GitHub "merge this when the requirements are met."
Which brings us to the part everyone forgets.

### Two repo settings the workflow depends on

1. **Settings → General → Allow auto-merge** must be on.
2. A **ruleset (or branch protection) on `main` that requires the `CI` status
   check.** Without a required check, there's nothing to wait for. A PR that is
   already mergeable can't have auto-merge enabled, so the command fails, or
   merges before CI finishes.

Here is the ruleset we ended up with (Settings → Rules → Rulesets → New branch
ruleset):

| Setting                       | Value                                              |
| ----------------------------- | -------------------------------------------------- |
| Name                          | `CI Checks`                                        |
| Enforcement status            | Active                                             |
| Bypass list                   | Repository roles Maintain and Write (always allow) |
| Target branches               | Default branch (`main`)                            |
| Restrict deletions            | On                                                 |
| Block force pushes            | On                                                 |
| Require status checks to pass | On, with **`CI`** added under required checks      |

Notes on those choices:

- The check name is the **job name** in the workflow (`name: CI`), not the
  workflow name. GitHub only offers checks that have run recently, so make
  sure CI has run at least once before you try to add it.
- We did *not* turn on "Require a pull request before merging", so the repo
  owner can still push directly in an emergency. Turn it on if you want PRs
  for everything.
- Leave "Require branches to be up to date" off, otherwise every Dependabot PR
  needs a rebase each time another one merges.

The same thing as a one-off command, which is also how you can check it
afterwards:

```sh
gh api repos/OWNER/REPO/rulesets --jq '.[] | {id, name, enforcement}'
gh api repos/OWNER/REPO/rulesets/ID \
  --jq '.rules[] | select(.type=="required_status_checks").parameters.required_status_checks'
# expected: [{"context":"CI","integration_id":15368}]
```

I initially created the ruleset with an empty required-checks list. It looked
done in the UI. Only the API showed the list was empty:

```sh
gh api repos/OWNER/REPO/rulesets/ID --jq '.rules'
```

**Takeaway:** verify settings through the API, not from memory of what you
clicked.

## 5. Modernize CI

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
      - run: pnpm run test
      - run: pnpm run build
```

The changes from the original: a single `on: [push, pull_request]` ran CI twice
per PR, so push is limited to `main`. `--frozen-lockfile` makes CI fail if
`pnpm-lock.yaml` is out of date instead of silently updating it. Permissions
are read-only. `pnpm/action-setup` no longer needs a `version:` once
`packageManager` is set in `package.json`:

```sh
pnpm pkg set packageManager="pnpm@$(pnpm -v)"
```

The job is named `CI`; that's the string the ruleset requires.

## 6. Publish to npm without a token (trusted publishing)

Long-lived `NPM_TOKEN` secrets leak, get over-scoped and need rotating. npm
now supports **trusted publishing** over OpenID Connect: GitHub proves to npm
"this workflow in this repository is running", and npm issues a short-lived
credential. Nothing to store.

On npmjs.com → your package → Settings → **Trusted Publisher**:

| Field             | Value                             |
| ----------------- | --------------------------------- |
| Publisher         | GitHub Actions                    |
| Organization/user | `UltiRequiem`                     |
| Repository        | `tixte-js`                        |
| Workflow filename | `publish.yml`                     |
| Environment name  | leave empty (unless you use one)  |
| Allowed actions   | enable direct `npm publish`       |

Two details that bite:

- The **workflow filename is part of the trust**. It must match exactly, and
  the publish has to happen in that file. This will matter in the next section.
- The config shows **"Pending validation"** until the first successful publish
  from that workflow.

The workflow needs the `id-token: write` permission to mint the OIDC token.
With trusted publishing, npm also records **provenance** automatically, so
consumers can see which commit and workflow built the package.

## 7. Make every merge a release

My first design was the textbook one: publish when a GitHub Release is
created. But the goal was "every commit to `main` releases", which means
something has to create the release. The obvious step is for a workflow to
create it with `GITHUB_TOKEN`, and that doesn't work:

> Events triggered by `GITHUB_TOKEN` don't start other workflow runs (apart
> from `workflow_dispatch` and `repository_dispatch`).

A release created by one workflow never triggers a second workflow. And since
npm's trust is tied to `publish.yml`, I couldn't just move publishing
elsewhere. The solution is to do **everything in one workflow**, triggered by
the push itself:

```yaml
name: Publish

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: write
  id-token: write

concurrency:
  group: publish
  cancel-in-progress: false

jobs:
  publish:
    if: >-
      github.event_name == 'workflow_dispatch' ||
      !contains(github.event.head_commit.message, '[skip release]')
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: pnpm/action-setup@v6
      - uses: actions/setup-node@v7
        with:
          node-version: "24"
          registry-url: https://registry.npmjs.org
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm run lint
      - run: pnpm run test

      - name: Compute next version
        id: version
        env:
          MESSAGE: ${{ github.event.head_commit.message }}
        run: |
          NAME=$(node -p "require('./package.json').name")
          CURRENT=$(npm view "$NAME" version 2>/dev/null || echo "0.0.0")
          IFS=. read -r MAJOR MINOR PATCH <<< "$CURRENT"
          SUBJECT=$(printf '%s' "$MESSAGE" | head -n 1)
          if [[ "$SUBJECT" == *":boom:"* || "$SUBJECT" == *"!:"* ]]; then
            NEXT="$((MAJOR + 1)).0.0"
          elif [[ "$SUBJECT" == *":sparkles:"* || "$SUBJECT" == feat* ]]; then
            NEXT="$MAJOR.$((MINOR + 1)).0"
          else
            NEXT="$MAJOR.$MINOR.$((PATCH + 1))"
          fi
          echo "version=$NEXT" >> "$GITHUB_OUTPUT"

      - run: npm version "${{ steps.version.outputs.version }}" --no-git-tag-version
      - run: pnpm run build
      - run: npm publish --access public

      - name: Create GitHub Release
        env:
          GH_TOKEN: ${{ github.token }}
        run: >-
          gh release create "v${{ steps.version.outputs.version }}"
          --target "$GITHUB_SHA" --generate-notes
```

How the pieces fit:

- **Versioning without commits.** The next version is the latest version
  *on npm* plus a bump. Nothing is committed back to `main`, so there's no
  bot commit, no loop, and no need to let a bot bypass branch protection.
- **Bump rules read the commit's first line.** Our commits use gitmoji, so
  `:boom:` or `!:` means major, `:sparkles:` or `feat` means minor, and
  everything else (including every Dependabot bump) is patch. If you use
  Conventional Commits you get the same behavior for free.
- **Order matters.** Lint and test run first; nothing is tagged or published
  if they fail. The GitHub Release is created last, after npm accepted the
  package.
- **`concurrency` with `cancel-in-progress: false`** queues releases instead
  of letting two runs compute the same next version.
- **`workflow_dispatch`** is a manual escape hatch.

### The `package.json` version is a placeholder

Since the real version is computed at publish time, the version in git is
meaningless. Leaving `"version": "1.0.0"` there forever is misleading, so we
set it to `0.0.0-development` (the convention semantic-release projects use)
and said so in the readme. The alternative is committing the bump back to
`main` from the workflow, but that requires letting the Actions bot bypass
your branch rules and adds a bot commit to every release. For a library this
small, the placeholder is simpler.

### A skip marker that didn't skip

I added `[skip release]` for commits that shouldn't publish, and put it in the
title of a docs-only PR to try it. It still released. We squash-merge, and the
squash commit's message isn't necessarily the PR title, so the marker never
reached `head_commit.message`. If you rely on a skip token, put it in the
commit body that actually lands, or filter on changed paths instead.

## 8. Docs on GitHub Pages

The original docs were TypeDoc output on Netlify, and the Netlify GitHub app
was the one failing check on every PR. GitHub Pages is free, lives next to the
code, and needs no third-party app:

```yaml
name: Docs

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: pnpm/action-setup@v6
      - uses: actions/setup-node@v7
        with:
          node-version: "24"
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm run build:docs
      - uses: actions/upload-pages-artifact@v4
        with:
          path: docs

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

Set **Settings → Pages → Source** to **GitHub Actions** or the deploy job
fails. One more gotcha: if your account has a custom domain on its user site
(ours is `ulti.js.org`), project pages are served under it
(`ulti.js.org/tixte-js/`), not at `username.github.io/repo/`. I linked the
wrong URL first.

## 9. Does it work?

After merging the release workflow, the very first run published
`@ultirequiem/tixte@1.0.1` and created the GitHub Release, with no token
involved (that first publish is what validates the trusted publisher). Two
later merges made
1.0.2 and 1.0.3 the same way. You can check the whole chain from the CLI:

```sh
gh run list --workflow publish.yml --limit 3
gh release list --limit 3
npm view @ultirequiem/tixte version
```

## What's not proven, and what to check

I'd rather say this plainly than imply it's all verified:

- **Dependabot auto-merge → release.** Each piece works on its own, but when
  I wrote this no Dependabot PR had gone through the whole chain. It's
  possible that a merge made by auto-merge with the built-in token won't
  trigger the publish run (the `GITHUB_TOKEN` rule from section 7 again). If
  the first auto-merged PR doesn't release, give the auto-merge workflow a
  fine-grained PAT or GitHub App token instead of `GITHUB_TOKEN`.
- **Every merge is a release**, including docs-only changes. Fine for a small
  library; for anything bigger, filter on `paths:` or move to
  release-please/Changesets so releases are batched.
- **Major Dependabot updates still need a human.** That's on purpose.

## The checklist

If you want to copy this for your own package:

1. Green baseline: lint, test, build.
2. `pnpm up --latest`; hold back anything your toolchain doesn't support yet.
3. Smoke-test the *built* package (`node -e 'import("./lib/index.js")'`).
4. `dependabot.yml` for `npm` and `github-actions`.
5. Auto-merge workflow for patch and minor; enable **Allow auto-merge**.
6. Ruleset on `main` requiring your CI job by name, verified through the API.
7. npm trusted publisher pointing at `publish.yml`, with the environment
   field empty.
8. One workflow that tests, versions, publishes and creates the release.
9. Docs on GitHub Pages; Source set to GitHub Actions.
10. Merge something and watch `gh run list` do the rest.

The library went from "last published seven months ago" to maintaining itself
in an afternoon, and most of the time went into the mistakes: a build that
couldn't be imported, a ruleset with no checks, a workflow that couldn't
trigger another workflow. Those are the parts worth knowing before you start.
