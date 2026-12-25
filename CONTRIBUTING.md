# Contributing to Scout

Report bugs and ideas in [Scout's issues](https://github.com/ForYouzi/scout/issues). To build and run the app, see
[DEVELOPMENT.md](DEVELOPMENT.md).

## Releasing

Push a tag named `vX.Y.Z` (for example `v0.1.0`) on a commit that is on `main`. No other tag format is allowed.
[`release-scout.yml`](.github/workflows/release-scout.yml) then builds the macOS, Windows, and Linux installers and
publishes them with `SHA256SUMS` as a GitHub Release. Pull requests and pushes to `main` only run CI (`Lint and Test`).

Scout has its own version numbers, separate from Yaak's. Never push Yaak's tags to this repository.

GitHub can pause workflows on this fork when its Actions usage is high. The Actions tab then shows "Workflows are not
currently being run on this fork", and nothing runs, not even for a pushed tag. A maintainer re-enables them from the
Actions tab; the API cannot. A tag pushed while workflows were paused has to be pushed again, or released under a new
version.

## Syncing with upstream

```sh
git remote add upstream https://github.com/mountain-loop/yaak.git   # once
git fetch --no-tags upstream
git switch -c sync/upstream-YYYY-MM-DD origin/main
git merge upstream/main
```

Land the sync through a pull request with a merge commit, never a squash.

These files are Scout's own. Keep them when you resolve conflicts:

- `README.md`, `CONTRIBUTING.md`, `CLAUDE.md`, and `.github/`
- `crates-tauri/yaak-app-client/tauri.scout.conf.json` and `scout.desktop`
- `crates-tauri/yaak-app-client/icons/scout*`
- `plugins/themes-yaak/src/themes/apollo.ts` and its test

Also keep Scout's lines in two shared files: the Apollo themes in `plugins/themes-yaak/src/index.ts`, and `apollo` and
`apollo-light` as the default themes in `crates/yaak-models/src/queries/settings.rs`.

Scout removed the files that only serve Yaak's own project: its release, sponsor, and policy workflows, `npm/`,
`flatpak/`, `AGENTS.md`, `.agents/`, `.codex/`, `.claude-plugin/`, `.claude-context.md`, and `greptile.json`. If a sync
reports a conflict on one of them, or adds a new one, remove it with `git rm`.
