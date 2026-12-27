import test, { before } from "node:test";
import assert from "node:assert";
import { ESLint, Linter } from "eslint";

import { dumpI18n } from "./i18n-dump-core";

const RULE_ID = "@intlify/vue-i18n/no-missing-keys";
const ERROR_SEVERITY: Linter.Severity = 2;
const EXISTING_KEY = "ui.common.back";
const MISSING_KEY = "ui.common.thisKeyDoesNotExist";

const scriptUsing = (key: string) => `import { useI18n } from "vue-i18n";

export const useLabel = () => {
  const { t } = useI18n();
  return t("${key}");
};
`;

const templateUsing = (key: string) => `<template>
  <div>{{ $t("${key}") }}</div>
</template>
`;

const missingKeySeverities = async (code: string, filePath: string) => {
  const [result] = await new ESLint().lintText(code, { filePath });
  return result.messages.filter(({ ruleId }) => ruleId === RULE_ID).map(({ severity }) => severity);
};

before(dumpI18n);

const cases = [
  { name: "script", filePath: "src/renderer/i18n_lint_sample.ts", codeUsing: scriptUsing },
  { name: "template", filePath: "src/renderer/i18n_lint_sample.vue", codeUsing: templateUsing },
];

cases.forEach(({ name, filePath, codeUsing }) => {
  test(`lint fails on a missing translation key in a ${name}`, async () => {
    assert.deepStrictEqual(await missingKeySeverities(codeUsing(MISSING_KEY), filePath), [ERROR_SEVERITY]);
  });

  test(`lint accepts an existing translation key in a ${name}`, async () => {
    assert.deepStrictEqual(await missingKeySeverities(codeUsing(EXISTING_KEY), filePath), []);
  });
});
