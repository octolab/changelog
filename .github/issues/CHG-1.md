---
code: CHG-1
id: I_kwDOWMVdOs8AAAABsVCMqw
databaseId: 7269813419
number: 3
url: https://github.com/octolab/changelog/issues/3
title: "catalog: restore verified delivery links on older announcements"
issueType: Task
labels: []
assignees:
  - kamilsk
milestone: null
parent: null
issueFields: {}
state: OPEN
stateReason: null
duplicateOf: null
createdAt: 2026-12-25T11:33:26Z
updatedAt: 2026-12-25T11:33:26Z
lastEditedAt: null
closedAt: null
---

# catalog: restore verified delivery links on older announcements

## Motivation

Early automated announcements could be published before the workflow passed links from the release's delivery channels. In the catalog snapshot reviewed on 2026-12-25, 11 automated releases have an empty `neighbors` list. An empty list can also be correct for a project that publishes only an announcement.

The [Harness v0.2.3 announcement](https://github.com/octolab/changelog/blob/main/history/harness/2026-12-03-v0.2.3.json) and the [Homebrew delivery record](https://github.com/octolab/homebrew-tap/blob/main/history/harness/v0.2.3.json) agree on repository ID, tag and source commit. The announcement currently omits that delivery channel. The historical follow-up is tracked in [changelog-action #11](https://github.com/octomation/changelog-action/issues/11).

## Scope

Review the empty lists against historical records of the delivery showcases. Restore a neighbor only when the delivery record proves that the same release was published. Harness v0.2.3 is the first verified case.

## Acceptance criteria

- [ ] The review lists the candidate announcements and identifies the verified delivery records by repository ID, tag and source commit. Each candidate without a match has a recorded reason for leaving it alone.
- [ ] The Harness v0.2.3 announcement carries the Brew neighbor supported by its Homebrew history record. Any other addition meets the same evidence rule.
- [ ] The diff changes only `neighbors` in the verified announcements and leaves all other bytes of their records and pictures intact.
- [ ] The catalog check and Pages build pass. After deployment, the Harness announcement exposes the verified Brew link.

## Out of scope

Changes to the publisher workflow, the shared schema, release tags, historical pictures or announcements without verified delivery records.
