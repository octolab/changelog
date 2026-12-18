# Agent guide

This repository is the changelog of OctoLab: the announcements of the releases of its products, served at [changelog.octolab.org](https://changelog.octolab.org/). It is a showcase of type `changelog` of the Hugs family. It holds data only: the site is built by [octolab/hugs](https://github.com/octolab/hugs), and nothing here renders a page.

## What writes what

| Path | Written by | Notes |
| --- | --- | --- |
| `hugs.json` | by hand | `#Showcase` of the contract of Hugs: `schema: 1`, `type: "changelog"`, the site. The action refuses to write when it is missing, of another type, or older than its contract |
| `history/<project>/<day>-<key>.json` | changelog-action, in a project's release (`publish`); by hand | One announcement, `#ChangelogVersion` of the contract. `<project>` is `project.name`, `<day>` the UTC day of `published_at`, `<key>` the tag, the milestone or `revived`. The action writes `kind: "release"` and `written_by: "octomation/changelog-action@vX.Y.Z"`; a hand-written one says `written_by: "manual"` |
| `ownership.yml` | changelog-action, at the first publication of a project; by hand | The names this showcase holds: one line per project, `<name>: {"<repository id>": "owner/repo"}`, sorted bytewise by name, nothing else, a final newline. The action claims a free name in the commit of its first announcement and rewrites a stale label; a maintainer reserves a name by adding its line, and only removing a line frees a name. One repository may hold several projects |
| `history/<project>/<day>-<key>.png` | the same | The picture of the announcement, named by its `thumb`; `thumb` is `null` when there is none |
| `package.json`, `package-lock.json` | by hand | Pin changelog-action, whose package ships the check of the announcements |
| `.github/workflows/pages.yml` | by hand | Checks, builds, guards and deploys; pins Hugs by the commit of a tag, every step pins the same commit |

An announcement holds facts, never an address of a page or a command. A release has `tag` and `sha` and `milestone: null`; a `milestone` has its kebab-case key in `milestone`; a `milestone` or a `revival` has `tag`, `sha`, `links.release` and `links.notes` set to `null`. Every key is required, `null` where unknown; `neighbors` is the list of the project's other channels as the publisher passed them, `[]` in a hand-written one. An announcement the action wrote is not edited here, but to take it over when a publisher ends (`written_by: "manual"`), or to complete `neighbors` with the links its publisher gives for that release when it announced without them: every other byte is kept.

## Who checks what

- **changelog-action** (`npm run check`): every announcement against the contract, its place under `history/`, its picture (PNG, 2400×1260 or 1200×630, at most 2 MiB), and `ownership.yml`: its grammar, a line for every project with announcements (a project without one fails at once), and every announcement, hand-written ones too, of the repository id on its project's line. `PUB_CHANGELOG` only admits publishers when the action writes; no check here reads it, and it never reads `ownership.yml`.
- **Hugs** (`check`, then `build`): `hugs.json`, no trace of the earlier contract (`changelog/`, `publisher`, `link`), every announcement against the contract, and the files it names; then the site, with a page per project at `/catalog/<project>/` and per announcement at `/catalog/<project>/<day>-<key>/`, their twins and the feed.

The first failure stops the workflow, and what is deployed stays.

The guard of the deploy is Hugs's too (`command: guard`), the last step before the deploy in the job `deploy`, so a re-run of an old run's deploy job runs it again. It refuses a commit other than the one of the run's event, one not on `main`, one behind the live site (the last successful `github-pages` deployment) or diverged from it unless it is the head of `main` (a rewound or rewritten `main` deploys with a warning), and any build once a successful deployment was created after its run started. It holds while the deploys take turns in one concurrency group that cancels nothing and keeps up to 100 runs waiting (`queue: max`). A run made before the guard can still be re-run with its own workflow file for 30 days. This repository keeps no copy of it. It also holds the build to every newer deployment that may have gone live, and refuses an artifact of an earlier attempt (re-run all jobs); the full rules and the way out are in octolab/hugs, `hub/README.md`.

## Check and build

Node 22 or newer, on macOS or Linux; both checks run `cue` v0.18.0, from `PATH` or downloaded at its pin. Hugs and the action at the commits the workflow and `package.json` pin; `HUGS` names a checkout of octolab/hugs:

```sh
export HUGS=<checkout>
npm ci
npm run check
node "$HUGS/hub/hugs.mjs" check --root . --repository octolab/changelog
npm run build   # writes _site/
node "$HUGS/hub/serve.mjs" --dir _site
```

## Ground rules

- The agent prepares a change in full and hands over its commit message; the maintainer reviews, commits and pushes.
- An announcement says only what the release, its notes and the project say.
- Nothing is created on GitHub — issues, comments, pull requests, branches, tags, releases, variables — without the owner's explicit word.
