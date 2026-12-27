# fix: make lint report missing translation keys

Refs #1726

## Problem

`localeDir` in `eslint.config.mjs` matches no file, so `@intlify/vue-i18n/no-missing-keys` has no messages to compare
with and reports nothing. The rule is also only a warning, which does not fail CI.

## Change

- `localeDir` becomes `.i18n-cache/*.json`, the files `yarn dumpi18n` writes.
- `no-missing-keys` becomes an error.
- The dump moves to `test/i18n-dump-core.ts` so that a test can wait for it. `yarn dumpi18n` still runs
  `test/i18n-dump.ts`.
- `yarn lint:fix` writes the dump first, so that a key added since the last dump is not reported as missing.
- `test/test_i18n_lint.ts` lints a missing key and an existing one with the real config.

## Out of scope

Keys built at run time, which the rule cannot check.
