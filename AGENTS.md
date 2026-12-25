# AGENTS.md

The Node client of [Sphericon](https://github.com/getsphericon/sphericon)'s external API.

- `src/generated/` and `api.typedoc.json` are written by `mise run generate` and never edited by hand.
  `OPENAPI_VERSION` names the Sphericon release whose contract it was generated from. A mistake in
  an operation, a type or its description is fixed in that repository's contract, and comes here
  with its next release.
- `src/transport.ts` is written by hand: the token, the address, the API version of every
  request.
- `dist/` is the package as applications install it from this repository. It is committed, because pnpm
  refuses to build a package from Git. `mise run generate` writes it: run it after any change of `src/`.
- `mise run test` runs the checks. A test reads what the client sends, through its public functions.
- A commit follows Conventional Commits: release-please writes the changelog and the version from
  them. A person merges its pull request to release.
- The daily update, `sdk-update.yml`, is shared by every SDK and lives in the Sphericon repository.
