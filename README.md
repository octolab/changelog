# 🆕 Changelog

> What OctoLab's products shipped, and when.

The announcements of the releases of OctoLab's products, served at [changelog.octolab.org](https://changelog.octolab.org/).

## How an announcement gets here

1. A project releases a stable tag.
2. Its release workflow runs [octomation/changelog-action](https://github.com/octomation/changelog-action). The action writes one record, `changelog/<date>-<project>-<key>/index.json`, with its picture `thumb.png` next to it, and commits it to `main`.
3. The push builds the site again and deploys it.

A record follows the schema of the action, `schema/changelog.cue`: the action owns the contract, and this repository follows it. An announcement written before a project used the action says so with `publisher: "manual"`.

## Who may publish

- **The registry.** The organization variable `PUB_CHANGELOG` holds a JSON object of project name to repository id, and it is shared with this repository alone. The action reads it before it writes: a project that is not there is refused, and the refusal prints the command that admits it. A name belongs to one repository for good.
- **The app.** A release workflow writes here with a token of the GitHub App that is installed on this repository with Contents: write and Variables: read.
- **The check.** `package.json` pins the action as a development dependency, and with it the schema and the command that checks the records:

  ```sh
  npm ci
  PUB_CHANGELOG='{"<project>":<repository id>}' npm run check -- --gate required
  ```

  It holds every record against the schema of its type, and then what the schema cannot see: the directory and its files, the picture, one repository per project, and that the registry admits whoever published. The workflow runs it before the build, so a record that breaks a rule is never deployed.

## The site

The pages are made by the build of [octolab/hugs](https://github.com/octolab/hugs), the one that also builds [hugs.octolab.net](https://hugs.octolab.net/). It gives every announcement a page, every project its story, and each of them a twin for an agent: `index.md` and `index.json` in the same folder, with an Atom feed of everything.

```sh
git clone --branch v0.1.0 https://github.com/octolab/hugs .hugs
node .hugs/hub/build.mjs --site changelog --records changelog --out dist
```

Node 22 or newer is enough. Take the tag the workflow pins. [`.github/workflows/pages.yml`](.github/workflows/pages.yml) checks the records and builds the site with the action of octolab/hugs, pinned by the commit of a tag; it does so for every pull request and after every push that changes a record, and deploys the result to GitHub Pages after a push. A new build of Hugs reaches this site as a pull request of Dependabot that moves the pin, and the site it builds is checked there before it is deployed.

An empty `changelog/` stops the build: what is deployed stays until there is an announcement to tell.
