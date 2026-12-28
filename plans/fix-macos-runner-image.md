# fix: run the macOS build on a supported runner image

Refs #1729

`macos-14` is retired, so the build is cancelled before it starts. `runs-on` becomes `macos-26` (arm64, like before:
the build passes `--arch=arm64`).

The signing failure is fixed separately (#1730). The agreement error from Apple's notary service can only be cleared in
the Apple Developer account.
