# Release notes

Each production release has a notes file here, named exactly after its tag:
`release-notes/v2.1.0.md` for tag `v2.1.0`. CI publishes it as the body of the GitHub release,
followed by GitHub's generated "Full Changelog" link.

## Releasing

1. Copy [`TEMPLATE.md`](TEMPLATE.md) to `release-notes/vX.Y.Z.md` and fill it in. Delete the
   sections that don't apply; the `<!-- -->` hints don't show on GitHub, so they can stay.
2. Commit it with the release, so it's in the commit you're about to tag.
3. Tag that commit and push the tag: `git tag vX.Y.Z && git push origin vX.Y.Z`.

On a tag push, the `release-notes` job checks that the file exists **before** prod is deployed.
If it's missing, nothing is deployed: add the file, move the tag to the new commit
(`git tag -f vX.Y.Z && git push -f origin vX.Y.Z`), and push again.

## Versioning

- **Patch** (`v2.0.1`): fixes, dependency and security updates, infrastructure changes visitors don't notice.
- **Minor** (`v2.1.0`): new or changed things on the site or in the contact form.
- **Major** (`v3.0.0`): a rebuild or a change in how the site is hosted.
