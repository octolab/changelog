# Agent guide

This repository is the changelog of OctoLab: the announcements of the releases of its products, served at [changelog.octolab.org](https://changelog.octolab.org/). It is a showcase of type `changelog` of the Hugs family. It holds data only: the site is built by [octolab/hugs](https://github.com/octolab/hugs), and nothing here renders a page.

## What writes what

| Path | Written by | Notes |
| --- | --- | --- |
| `hugs.json` | by hand | `#Showcase` of the contract of Hugs: `schema: 1`, `type: "changelog"`, the site. The action refuses to write when it is missing, of another type, or older than its contract |
| `history/<project>/<day>-<key>.json` | changelog-action, in a project's release (`publish`); by hand | One announcement, `#ChangelogVersion` of the contract. `<project>` is `project.name`, `<day>` the UTC day of `published_at`, `<key>` the tag, the milestone or `revived`. The action writes `kind: "release"` and `written_by: "octomation/changelog-action@vX.Y.Z"`; a hand-written one says `written_by: "manual"` |
| `history/<project>/<day>-<key>.png` | the same | The picture of the announcement, named by its `thumb`; `thumb` is `null` when there is none |
| `package.json`, `package-lock.json` | by hand | Pin changelog-action, whose package ships the check of the announcements |
| `.github/workflows/pages.yml` | by hand | Checks, builds and deploys; pins Hugs by the commit of a tag |

An announcement holds facts, never an address of a page or a command. A release has `tag` and `sha` and `milestone: null`; a `milestone` has its kebab-case key in `milestone`; a `milestone` or a `revival` has `tag`, `sha`, `links.release` and `links.notes` set to `null`. Every key is required, `null` where unknown; `neighbors` is the list of the project's other channels as the publisher passed them, `[]` in a hand-written one. An announcement the action wrote is not edited here, but to take it over when a publisher ends (`written_by: "manual"`).

## Who checks what

- **changelog-action** (`npm run check -- --gate required`): every announcement against the contract, its place under `history/`, its picture (PNG, 2400×1260 or 1200×630, at most 2 MiB), one repository per project name, and that `PUB_CHANGELOG` admits every announcement that is not `manual`.
- **Hugs** (`check`, then `build`): `hugs.json`, no trace of the earlier contract (`changelog/`, `publisher`, `link`), every announcement against the contract, and the files it names; then the site, with a page per project at `/catalog/<project>/` and per announcement at `/catalog/<project>/<day>-<key>/`, their twins and the feed.

The first failure stops the workflow, and what is deployed stays.

## Check and build

Node 22 or newer, on macOS or Linux; both checks run `cue` v0.18.0, from `PATH` or downloaded at its pin. Hugs and the action at the commits the workflow and `package.json` pin; `HUGS` names a checkout of octolab/hugs:

```sh
export HUGS=<checkout>
npm ci
PUB_CHANGELOG='{"<project>":<repository id>}' npm run check -- --gate required
node "$HUGS/hub/hugs.mjs" check --root . --repository octolab/changelog
npm run build   # writes _site/
node "$HUGS/hub/serve.mjs" --dir _site
```

## Ground rules

- The agent prepares a change in full and hands over its commit message; the maintainer reviews, commits and pushes.
- An announcement says only what the release, its notes and the project say.
- Nothing is created on GitHub — issues, comments, pull requests, branches, tags, releases, variables — without the owner's explicit word.
