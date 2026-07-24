# Contributing to Soundscape

Thanks for helping build a collaborative bioacoustic base.

## Ground rules

- Spec-before-code when a Sky-Forge story exists under `spec/stories/`
- Prefer small PRs with tests for API and core types
- Privacy by default: treat audio as sensitive; do not commit recordings or secrets
- Map colors must not be the only signal (add labels / patterns for accessibility)

## Setup

```bash
pnpm install
pnpm --filter @soundscape/core build
pnpm --filter @soundscape/api test
```

## Branch & PR

1. Fork or branch from `main`
2. Keep commits focused
3. Open a PR with a short “why” and how to verify

## Code of conduct

See [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md).
