import fs from "node:fs";
import path from "node:path";

const CHROMIUM_DIR = "chromium";

// extraResource rewrites relative symlinks to absolute paths, which breaks the signature of Chrome's framework.
export const copyBundledChromium = (projectDir: string, appResourcesDir: string): Promise<void> =>
  fs.promises.cp(path.join(projectDir, CHROMIUM_DIR), path.join(appResourcesDir, CHROMIUM_DIR), {
    recursive: true,
    verbatimSymlinks: true,
  });
