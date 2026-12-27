import { dumpI18n } from "./i18n-dump-core";

const main = async () => {
  await dumpI18n();
  console.log("i18n JSON dumped to .i18n-cache/");
};

main();
