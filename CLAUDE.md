# Scout rules

Do not commit, push, or tag without explicit approval.

## Issues and pull requests

Every pull request closes the issues it finishes. Put a closing keyword for each one in the PR body (`Fixes #18,
fixes #19`), then check that they are linked: `gh pr view <pr> --repo ForYouzi/scout --json closingIssuesReferences`. Use
`Refs #N` only for an issue that stays open after the merge.

## Release tags

- The only allowed tag format is `vX.Y.Z`: no prefix, no suffix. Scout's versions started at `v0.0.1` and are separate
  from Yaak's.
- Title the milestone exactly like the tag it ships in.
- Create an annotated tag (`git tag -a vX.Y.Z -m "vX.Y.Z" <sha>`) and push it by name. Never use `git push --tags`:
  Yaak uses `v*` tags too, and they must not reach `origin`.

## Merge upstream before every release

Before pushing a `vX.Y.Z` release tag, merge the latest upstream Yaak into `main`:

1. Run `git fetch --no-tags upstream` and `git fetch origin`, then check `git rev-list --count main..upstream/main`.
   If it is 0, skip to step 4.
2. On a `sync/upstream-YYYY-MM-DD` branch from `origin/main`, run `git merge upstream/main`. Keep Scout's own files
   and leave out Yaak's project files, as listed in "Syncing with upstream" in `CONTRIBUTING.md`.
3. Land the sync as a real merge commit, never a squash, so the next sync does not replay the same upstream history.
   Wait for CI (`Lint and Test`) to pass first.
4. Tag the release only on a `main` commit that already contains `upstream/main`
   (`git merge-base --is-ancestor upstream/main main`).

## GitHub CLI

This clone has an `upstream` remote pointing at `mountain-loop/yaak`. Pass `--repo ForYouzi/scout` to every `gh`
command so issues, PRs and releases never land upstream.
