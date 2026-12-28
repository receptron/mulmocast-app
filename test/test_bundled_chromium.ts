import test from "node:test";
import assert from "node:assert";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { copyBundledChromium } from "../scripts/bundled-chromium";

const FRAMEWORK_DIR = path.join("chromium", "Chrome.framework");
const BINARY_NAME = "Chrome";
const LINKS = [
  { name: path.join("Versions", "Current"), target: "1.0" },
  { name: BINARY_NAME, target: path.join("Versions", "Current", BINARY_NAME) },
];

const createFramework = (projectDir: string) => {
  const frameworkDir = path.join(projectDir, FRAMEWORK_DIR);
  fs.mkdirSync(path.join(frameworkDir, "Versions", "1.0"), { recursive: true });
  fs.writeFileSync(path.join(frameworkDir, "Versions", "1.0", BINARY_NAME), "binary");
  LINKS.forEach(({ name, target }) => fs.symlinkSync(target, path.join(frameworkDir, name)));
};

test("copyBundledChromium", async (t) => {
  const workDir = fs.mkdtempSync(path.join(os.tmpdir(), "bundled-chromium-"));
  t.after(() => fs.rmSync(workDir, { recursive: true, force: true }));
  const projectDir = path.join(workDir, "project");
  const resourcesDir = path.join(workDir, "Resources");
  fs.mkdirSync(resourcesDir);

  await t.test("fails when chromium was not downloaded", async () => {
    await assert.rejects(copyBundledChromium(projectDir, resourcesDir), { code: "ENOENT" });
  });

  createFramework(projectDir);
  await copyBundledChromium(projectDir, resourcesDir);
  const copiedFramework = path.join(resourcesDir, FRAMEWORK_DIR);

  await t.test("keeps relative symlinks as they are", () => {
    const copiedTargets = LINKS.map(({ name }) => fs.readlinkSync(path.join(copiedFramework, name)));
    assert.deepStrictEqual(
      copiedTargets,
      LINKS.map(({ target }) => target),
    );
  });

  await t.test("the copy works without the source folder", () => {
    fs.rmSync(projectDir, { recursive: true });
    assert.equal(fs.readFileSync(path.join(copiedFramework, BINARY_NAME), "utf8"), "binary");
  });
});
