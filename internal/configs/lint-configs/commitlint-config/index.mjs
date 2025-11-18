const AllowedScopes = [
  "project",
  "style",
  "lint",
  "ci",
  "dev",
  "deploy",
  "other",
];

/** @type { import('cz-git').UserConfig } */
const CommitlintConfig = {
  extends: ["@commitlint/config-conventional"],
  plugins: ["commitlint-plugin-function-rules"],
  rules: {
    "body-leading-blank": [2, "always"],
    "footer-leading-blank": [1, "always"],
    "header-max-length": [2, "always", 108],
    "scope-enum": [0],
    "subject-case": [0],
    "subject-empty": [2, "never"],
    "type-empty": [2, "never"],
    "function-rules/scope-enum": [
      2,
      "always",
      (parsed) => {
        if (!parsed.scope || AllowedScopes.includes(parsed.scope)) {
          return [true];
        }

        return [false, `scope must be one of ${AllowedScopes.join(", ")}`];
      },
    ],
    "type-enum": [
      2,
      "always",
      [
        "feat",
        "fix",
        "perf",
        "style",
        "docs",
        "test",
        "refactor",
        "build",
        "ci",
        "chore",
        "revert",
        "types",
        "release",
      ],
    ],
  },
};

export default CommitlintConfig;
