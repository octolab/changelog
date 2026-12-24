# 📣 Changelog

> What OctoLab's products shipped, and when.

The announcements of the releases of OctoLab's products, served at [changelog.octolab.org](https://changelog.octolab.org/).

## What is here

```text
hugs.json                          the showcase: contract 1, type changelog, its site
ownership.yml                      the project names it holds, each bound to one repository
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
- `written_by: "manual"`: it needs no admission, but like any other announcement its `repository_id` must be the id on its project's line in `ownership.yml`; a new project gets its line in the same commit;
- `thumb`: `"<day>-<key>.png"` when the picture is next to the file (a PNG of 2400×1260 or 1200×630, at most 2 MiB), else `null`;
- `neighbors: []`;
- the rest as in the announcements already here: `project` (`name`, `emoji`, `about`, `url`, `kind`), `repository`, `repository_id`, `tag`, `sha`, `milestone`, `published_at`, `slogan`, `description` and `links` (`release`, `notes`, `page`).

Then run both checks and the build ([below](#check-and-build-it)): they name any other rule a file breaks, such as the length of `slogan` and `description`.

## Who may publish

- **The registry.** The organization variable `PUB_CHANGELOG` is the register of publishers: a JSON object of repository id to `owner/repo`, for example `{"1480960522": "octomation/changelog-action"}`, shared with this repository alone. Being a key is the admission; the `owner/repo` is there for people to read, and a renamed repository stays admitted by its id. The action reads it before it writes: a repository that is not there is refused, and the refusal prints the command that admits it. The registry holds no project names and decides nothing else.
- **`ownership.yml`.** The project names this showcase holds, at its root, one line per project, sorted by name: `reminders: {"1477481831": "tact-app/reminders"}`. The key is the project name, the directory `history/<project>/`; the repository id decides, and `owner/repo` is a label for people. A project belongs to one repository; one repository may hold several projects. Nothing else goes in the file: no comments, blank lines or indentation, and it ends with a newline.
  - **Who writes it.** The first publication of a project claims its name: the action adds the line in the same commit as the announcement, and rewrites the label when the repository was renamed. A maintainer reserves a name by adding its line by hand, and writes the line of a project whose first announcement is hand-written.
  - **Freeing a name.** Only removing its line frees a name. Taking a project's announcements over with `written_by: "manual"`, removing them, or removing its repository from `PUB_CHANGELOG` frees nothing.
  - **The check.** A project with announcements and no line fails the check at once, and so does an announcement, hand-written ones included, whose `repository_id` is not the id on its project's line. A line with no announcements is a reservation.
  - **Not the gate.** `PUB_CHANGELOG` never reads or writes the file: the registry admits publishers, the file holds the names.
- **The app.** A release workflow writes here with a token of the GitHub App that is installed on this repository with Contents: write and Variables: read.
- **The check.** `.github/actions/reader/action.yml` pins the action, and with it the command that checks the announcements: each against the contract, its place under `history/` and its picture, and every announcement against its line of `ownership.yml`. It does not read the registry.

## The site

The pages are made by [octolab/hugs](https://github.com/octolab/hugs), which also builds [hugs.octolab.net](https://hugs.octolab.net/); this repository has no build of its own. Hugs takes the type and the site from `hugs.json` and the sites of the other showcases of the family from the lock it carries. It gives every project a page at `/catalog/<project>/` and every announcement one at `/catalog/<project>/<day>-<key>/`, each with a twin for an agent, `index.md` and `index.json` in the same folder, and an Atom feed of everything.

[`.github/workflows/pages.yml`](.github/workflows/pages.yml) runs for every pull request and every push to `main` that changes an announcement, `hugs.json`, `ownership.yml`, the pins or the workflow, in this order: the check of the action, the `check` of Hugs (`hugs.json`, no trace of the earlier contract, every announcement against the contract, the pictures it names), the `build` of Hugs into `_site/`, and after a push the deployment to GitHub Pages. The first failure stops it, and what is deployed stays. The workflow takes Hugs by the commit of a release tag: a new version reaches this site as a pull request of Dependabot that moves the pin, and the site it builds is checked there before it is deployed.

## Check and build it

Node 22 or newer is enough, on macOS or Linux; both checks run `cue` v0.18.0, the one on `PATH` or a pinned release they download. Take Hugs and the action at the commits the workflow and `.github/actions/reader/action.yml` pin:

```sh
npm run check

git clone https://github.com/octolab/hugs .hugs && git -C .hugs checkout <commit>
node .hugs/hub/hugs.mjs check --root . --repository octolab/changelog
HUGS=.hugs npm run build   # node "$HUGS/hub/hugs.mjs" build --root . --repository octolab/changelog --out _site
node .hugs/hub/serve.mjs --dir _site
```
