# 🆕 Changelog

> What OctoLab's products shipped, and when.

The announcements of the releases of OctoLab's products, served at [changelog.octolab.org](https://changelog.octolab.org/).

## How an announcement gets here

1. A project releases a stable tag.
2. Its release workflow runs [octomation/changelog-action](https://github.com/octomation/changelog-action). The action writes one record, `changelog/<date>-<project>-<key>/index.json`, with its picture `thumb.png` next to it, and commits it to `main`.
3. The push builds the site again and deploys it.

A record follows the schema of the action, `schema/changelog.cue`: the action owns the contract, and this repository follows it. An announcement written before a project used the action says so with `publisher: "manual"`.

## The site

The pages are made by the build of [octolab/hugs](https://github.com/octolab/hugs), the one that also builds [hugs.octolab.net](https://hugs.octolab.net/). It gives every announcement a page, every project its story, and each of them a twin for an agent: `index.md` and `index.json` in the same folder, with an Atom feed of everything.

```sh
git clone https://github.com/octolab/hugs .hugs
node .hugs/hub/build.mjs --site changelog --records changelog --out dist
```

Node 22 or newer is enough. [`.github/workflows/pages.yml`](.github/workflows/pages.yml) does the same after every push that changes a record, and deploys the result to GitHub Pages. A change of the build itself reaches this site at the next record, or when the workflow is run by hand.

An empty `changelog/` stops the build: what is deployed stays until there is an announcement to tell.
