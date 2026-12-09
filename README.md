# 📣 Changelog

> What OctoLab's products shipped, and when.

The announcements of the releases of OctoLab's products, served at [changelog.octolab.org](https://changelog.octolab.org/).

## What is here

```text
hugs.json                          the showcase: contract 1, type changelog, its site
history/<project>/<day>-<key>.json an announcement
history/<project>/<day>-<key>.png  its picture, when it has one
```

`<day>` is the UTC day of `published_at`; `<key>` is the tag of a release, the milestone of a milestone, or `revived` for a project brought back. Every announcement follows `#ChangelogVersion` of the contract of [octolab/hugs](https://github.com/octolab/hugs), the package `schema/`: facts only, never the address of a page or a command.

## How an announcement gets here

1. A project releases a stable tag.
2. Its release workflow runs [octomation/changelog-action](https://github.com/octomation/changelog-action). The action writes one announcement, `history/<project>/<day>-<tag>.json`, with its picture next to it, and commits it to `main`.
3. The push checks the showcase, builds the site again and deploys it.

### Write one by hand

An event without a release, or a release from before a project used the action, is written by hand. Put the file at `history/<project>/<day>-<key>.json`, where `<project>` is `project.name`. Every key is required, `null` where there is nothing to say:

- `schema: 1` and `type: "changelog"`;
- `kind`: `release`, `milestone` or `revival`, and the fields that go with it:
  - a release has its stable `tag` and `sha`, `milestone: null`, `links.release` at `https://github.com/<repository>/releases/tag/<tag>` and `links.page: null`;
  - a milestone has `milestone`, its key in kebab-case (`started`, `redesign`), and `links.page` where to read about it, or `null`;
  - a revival has `milestone: null`, its key is `revived`, and `links.page` may say where to read about it;
  - a milestone or a revival has `tag`, `sha`, `links.release` and `links.notes` set to `null`;
- `written_by: "manual"`, which the registry below does not check;
- `thumb`: `"<day>-<key>.png"` when the picture is next to the file (a PNG of 2400×1260 or 1200×630, at most 2 MiB), else `null`;
- `neighbors: []`;
- the rest as in the announcements already here: `project` (`name`, `emoji`, `about`, `url`, `kind`), `repository`, `repository_id`, `tag`, `sha`, `milestone`, `published_at`, `slogan`, `description` and `links` (`release`, `notes`, `page`).

Then run both checks and the build ([below](#check-and-build-it)): they name any other rule a file breaks, such as the length of `slogan` and `description`.

## Who may publish

- **The registry.** The organization variable `PUB_CHANGELOG` holds a JSON object of project name to repository id, and it is shared with this repository alone. The action reads it before it writes: a project that is not there is refused, and the refusal prints the command that admits it. A name belongs to one repository for good.
- **The app.** A release workflow writes here with a token of the GitHub App that is installed on this repository with Contents: write and Variables: read.
- **The check.** `package.json` pins the action as a development dependency, and with it the command that checks the announcements: each against the contract, its place under `history/` and its picture, one repository per project, and that the registry admits whoever published, unless it is `manual`.

## The site

The pages are made by [octolab/hugs](https://github.com/octolab/hugs), which also builds [hugs.octolab.net](https://hugs.octolab.net/); this repository has no build of its own. Hugs takes the type and the site from `hugs.json` and the sites of the other showcases of the family from the lock it carries. It gives every project a page at `/catalog/<project>/` and every announcement one at `/catalog/<project>/<day>-<key>/`, each with a twin for an agent, `index.md` and `index.json` in the same folder, and an Atom feed of everything.

[`.github/workflows/pages.yml`](.github/workflows/pages.yml) runs for every pull request and every push to `main` that changes an announcement, `hugs.json`, the pins or the workflow, in this order: the check of the action, the `check` of Hugs (`hugs.json`, no trace of the earlier contract, every announcement against the contract, the pictures it names), the `build` of Hugs into `_site/`, and after a push the deployment to GitHub Pages. The first failure stops it, and what is deployed stays. The workflow takes Hugs by the commit of a release tag: a new version reaches this site as a pull request of Dependabot that moves the pin, and the site it builds is checked there before it is deployed.

## Check and build it

Node 22 or newer is enough, on macOS or Linux; both checks run `cue` v0.18.0, the one on `PATH` or a pinned release they download. Take Hugs and the action at the commits the workflow and `package.json` pin:

```sh
npm ci
PUB_CHANGELOG='{"<project>":<repository id>}' npm run check -- --gate required

git clone https://github.com/octolab/hugs .hugs && git -C .hugs checkout <commit>
node .hugs/hub/hugs.mjs check --root . --repository octolab/changelog
HUGS=.hugs npm run build   # node "$HUGS/hub/hugs.mjs" build --root . --repository octolab/changelog --out _site
node .hugs/hub/serve.mjs --dir _site
```

Without `PUB_CHANGELOG` and without `--gate required` the check skips the registry with a note; with the flag, a missing variable fails it.
