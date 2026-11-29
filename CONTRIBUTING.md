# Contributing

## Branches and commits

Start from an up-to-date `main`. Use `feat/<topic>`, `fix/<topic>` or `chore/<topic>` for focused work. Keep production changes out of direct pushes to `main`.

Commit each independently reviewable change with a descriptive Conventional Commit message, such as `fix(orders): reject duplicate rug entries` or `ci: run storefront browser tests`. Include regression coverage with its fix. Do not create empty commits or split a single change just to increase commit count.

## Before opening a pull request

Run from the project root:

```bash
npm test
npm run build
npm run test:ui
git diff --check
```

Install browser dependencies as described in the README. Update relevant documentation and lockfiles when behavior or dependencies change. Never commit environment credentials, customer records, uploads, dependencies or generated builds.

Use the pull request template to explain the problem, resulting behavior, verification and deployment impact. Target `main`; preserve meaningful commits with a merge commit or rebase merge. Avoid force-pushing shared branches.

## Repository settings

Maintainers should require the `verify` CI job and review approval on `main`, block force pushes/deletion, and enable available secret scanning and push protection. These settings must be configured in GitHub; this document does not activate them. Dependabot checks root, backend, frontend and Actions dependencies weekly.

The prepared CI workflow runs backend regression tests, builds the frontend and exercises mocked browser flows, retaining failure artifacts for seven days. It remains on local branch `chore/project-maintenance-ci` because publishing workflow files requires additional GitHub authorization. After authorization, restore `.github/workflows/ci.yml` from that branch into a focused commit and push it for review. Until then, run the checks above locally. Passing checks does not verify live payments or production infrastructure.
