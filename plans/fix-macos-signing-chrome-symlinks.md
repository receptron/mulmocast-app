# fix: keep the bundled Chrome's symlinks so that the macOS app can be signed

Refs #1730

## Problem

`extraResource` copies folders without `verbatimSymlinks`, so the relative links in Chrome's framework become absolute
paths into the build machine's checkout and `codesign` refuses the framework. The packager hides that error.

## Change

- `chromium` leaves `extraResource`. A `packageAfterCopy` hook copies it to the same place in the app with
  `verbatimSymlinks`. The hook runs before signing.
- `continueOnError: false` for signing: a failure stops the build with its own message.
- `test/test_bundled_chromium.ts` checks the links and that the copy does not need the source folder.

The copy can go back to `extraResource` once `@electron/packager` keeps symlinks there.
