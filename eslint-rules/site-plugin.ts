import type { CompatiblePlugin } from "typescript-eslint";
import { noComments } from "./no-comments";

const sitePluginWithRules = {
  meta: { name: "site" },
  rules: {
    "no-comments": noComments,
  },
};

export const sitePlugin: CompatiblePlugin = sitePluginWithRules;
