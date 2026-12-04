import type {
  IConfiguration,
  IRegularForbiddenRuleType,
} from "dependency-cruiser";

const layers = ["setup", "screens", "widgets", "features", "shared"];

const below = (layer: string) => layers.slice(layers.indexOf(layer) + 1);

const importsDownwardOnly: IRegularForbiddenRuleType[] = layers
  .slice(1)
  .map((layer) => ({
    name: `${layer}-imports-downward-only`,
    severity: "error",
    from: { path: `^src/${layer}/` },
    to: {
      path: "^src/",
      pathNot: [
        `^src/${layer}/`,
        ...below(layer).map((lower) => `^src/${lower}/`),
      ],
    },
  }));

const importRules: IConfiguration = {
  forbidden: [
    {
      name: "no-circular",
      severity: "error",
      from: {},
      to: { circular: true },
    },
    ...importsDownwardOnly,
    {
      name: "slice-never-imports-a-sibling",
      severity: "error",
      from: { path: "^src/(screens|widgets|features)/([^/]+)/" },
      to: {
        path: "^src/(screens|widgets|features)/([^/]+)/",
        pathNot: "^src/$1/$2/",
      },
    },
    {
      name: "slice-through-its-index-from-outside",
      severity: "error",
      from: {
        path: "^(app|src)/",
        pathNot: "^src/(screens|widgets|features)/([^/]+)/",
      },
      to: {
        path: "^src/(screens|widgets|features)/[^/]+/.+",
        pathNot: "^src/(screens|widgets|features)/[^/]+/index\\.ts$",
      },
    },
    {
      name: "app-imports-only-setup-and-screens",
      severity: "error",
      from: { path: "^app/" },
      to: { path: "^src/", pathNot: "^src/(setup|screens)/" },
    },
  ],
  options: {
    doNotFollow: { path: "node_modules" },
    exclude: { path: "^(\\.next|node_modules|test-results)/" },
    tsConfig: { fileName: "tsconfig.json" },
    tsPreCompilationDeps: true,
  },
};

export default importRules;
